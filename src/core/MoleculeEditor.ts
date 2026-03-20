import * as THREE from 'three'
import type { Atom, Bond, AtomType, BondType, MoleculeData, MoleculeInfo } from '../types'
import { ATOM_CONFIGS, AUTO_BOND_THRESHOLD } from '../config/atoms'
import { AtomRenderer } from './AtomRenderer'
import { BondRenderer } from './BondRenderer'

export class MoleculeEditor {
  private atoms: Map<string, Atom> = new Map()
  private bonds: Map<string, Bond> = new Map()
  private atomRenderer: AtomRenderer
  private bondRenderer: BondRenderer
  private selectedAtoms: Set<string> = new Set()
  private atomIdCounter: number = 0
  private bondIdCounter: number = 0

  constructor(atomRenderer: AtomRenderer, bondRenderer: BondRenderer) {
    this.atomRenderer = atomRenderer
    this.bondRenderer = bondRenderer
  }

  generateAtomId(): string {
    return `atom_${++this.atomIdCounter}`
  }

  generateBondId(): string {
    return `bond_${++this.bondIdCounter}`
  }

  addAtom(type: AtomType, position: { x: number; y: number; z: number }): Atom {
    const id = this.generateAtomId()
    const atom: Atom = {
      id,
      type,
      position: { ...position }
    }
    
    this.atoms.set(id, atom)
    this.atomRenderer.addAtom(atom)
    
    this.autoCreateBonds(atom)
    
    return atom
  }

  removeAtom(atomId: string): void {
    const atom = this.atoms.get(atomId)
    if (!atom) return

    const bondsToRemove: string[] = []
    this.bonds.forEach((bond, bondId) => {
      if (bond.atom1Id === atomId || bond.atom2Id === atomId) {
        bondsToRemove.push(bondId)
      }
    })
    
    bondsToRemove.forEach(bondId => this.removeBond(bondId))
    
    this.atomRenderer.removeAtom(atom)
    this.atoms.delete(atomId)
    this.selectedAtoms.delete(atomId)
  }

  getAtom(atomId: string): Atom | undefined {
    return this.atoms.get(atomId)
  }

  getAllAtoms(): Atom[] {
    return Array.from(this.atoms.values())
  }

  updateAtomPosition(atomId: string, position: { x: number; y: number; z: number }): void {
    const atom = this.atoms.get(atomId)
    if (!atom) return
    
    atom.position = { ...position }
    this.atomRenderer.updateAtomPosition(atom)
    
    this.bonds.forEach(bond => {
      if (bond.atom1Id === atomId || bond.atom2Id === atomId) {
        this.bondRenderer.updateBond(bond, this.atoms)
      }
    })
  }

  addBond(atom1Id: string, atom2Id: string, type: BondType = 'single'): Bond | null {
    if (atom1Id === atom2Id) return null
    
    for (const bond of this.bonds.values()) {
      if (
        (bond.atom1Id === atom1Id && bond.atom2Id === atom2Id) ||
        (bond.atom1Id === atom2Id && bond.atom2Id === atom1Id)
      ) {
        return null
      }
    }
    
    const id = this.generateBondId()
    const bond: Bond = {
      id,
      atom1Id,
      atom2Id,
      type
    }
    
    this.bonds.set(id, bond)
    this.bondRenderer.addBond(bond, this.atoms)
    
    return bond
  }

  removeBond(bondId: string): void {
    const bond = this.bonds.get(bondId)
    if (!bond) return
    
    this.bondRenderer.removeBond(bond)
    this.bonds.delete(bondId)
  }

  updateBondType(bondId: string, type: BondType): void {
    const bond = this.bonds.get(bondId)
    if (!bond) return
    
    bond.type = type
    this.bondRenderer.updateBond(bond, this.atoms)
  }

  getBond(bondId: string): Bond | undefined {
    return this.bonds.get(bondId)
  }

  getAllBonds(): Bond[] {
    return Array.from(this.bonds.values())
  }

  getBondBetweenAtoms(atom1Id: string, atom2Id: string): Bond | undefined {
    for (const bond of this.bonds.values()) {
      if (
        (bond.atom1Id === atom1Id && bond.atom2Id === atom2Id) ||
        (bond.atom1Id === atom2Id && bond.atom2Id === atom1Id)
      ) {
        return bond
      }
    }
    return undefined
  }

  private autoCreateBonds(newAtom: Atom): void {
    const newPosition = new THREE.Vector3(
      newAtom.position.x,
      newAtom.position.y,
      newAtom.position.z
    )
    
    this.atoms.forEach((atom, atomId) => {
      if (atomId === newAtom.id) return
      
      const position = new THREE.Vector3(
        atom.position.x,
        atom.position.y,
        atom.position.z
      )
      
      const distance = newPosition.distanceTo(position)
      
      if (distance <= AUTO_BOND_THRESHOLD) {
        this.addBond(newAtom.id, atomId, 'single')
      }
    })
  }

  selectAtom(atomId: string, addToSelection: boolean = false): void {
    if (!addToSelection) {
      this.clearSelection()
    }
    
    const atom = this.atoms.get(atomId)
    if (atom) {
      this.selectedAtoms.add(atomId)
      this.atomRenderer.setAtomSelected(atom, true)
    }
  }

  deselectAtom(atomId: string): void {
    const atom = this.atoms.get(atomId)
    if (atom) {
      this.selectedAtoms.delete(atomId)
      this.atomRenderer.setAtomSelected(atom, false)
    }
  }

  toggleAtomSelection(atomId: string): void {
    if (this.selectedAtoms.has(atomId)) {
      this.deselectAtom(atomId)
    } else {
      this.selectAtom(atomId, true)
    }
  }

  clearSelection(): void {
    this.selectedAtoms.forEach(atomId => {
      const atom = this.atoms.get(atomId)
      if (atom) {
        this.atomRenderer.setAtomSelected(atom, false)
      }
    })
    this.selectedAtoms.clear()
  }

  getSelectedAtoms(): Atom[] {
    return Array.from(this.selectedAtoms)
      .map(id => this.atoms.get(id))
      .filter((atom): atom is Atom => atom !== undefined)
  }

  getSelectedAtomIds(): string[] {
    return Array.from(this.selectedAtoms)
  }

  hasSelection(): boolean {
    return this.selectedAtoms.size > 0
  }

  deleteSelectedAtoms(): void {
    const selectedIds = Array.from(this.selectedAtoms)
    selectedIds.forEach(id => this.removeAtom(id))
  }

  loadMolecule(data: MoleculeData): void {
    this.clear()
    
    const atomIdMap: Map<number, string> = new Map()
    
    data.atoms.forEach((atomData, index) => {
      const atom = this.addAtom(atomData.type, atomData.position)
      atomIdMap.set(index, atom.id)
    })
    
    data.bonds.forEach(bondData => {
      const atom1Id = atomIdMap.get(bondData.atom1Index)
      const atom2Id = atomIdMap.get(bondData.atom2Index)
      if (atom1Id && atom2Id) {
        this.addBond(atom1Id, atom2Id, bondData.type)
      }
    })
  }

  exportMolecule(): MoleculeData {
    const atomIdToIndex: Map<string, number> = new Map()
    const atoms = this.getAllAtoms()
    
    atoms.forEach((atom, index) => {
      atomIdToIndex.set(atom.id, index)
    })
    
    const bonds = this.getAllBonds().map(bond => ({
      atom1Index: atomIdToIndex.get(bond.atom1Id)!,
      atom2Index: atomIdToIndex.get(bond.atom2Id)!,
      type: bond.type
    }))
    
    return {
      name: 'Custom Molecule',
      atoms: atoms.map(atom => ({
        type: atom.type,
        position: { ...atom.position }
      })),
      bonds
    }
  }

  getMoleculeInfo(): MoleculeInfo {
    const atoms = this.getAllAtoms()
    const bonds = this.getAllBonds()
    
    const atomCounts: Map<AtomType, number> = new Map()
    let molecularWeight = 0
    
    atoms.forEach(atom => {
      const count = atomCounts.get(atom.type) || 0
      atomCounts.set(atom.type, count + 1)
      molecularWeight += ATOM_CONFIGS[atom.type].atomicMass
    })
    
    const formula = this.generateFormula(atomCounts)
    
    return {
      formula,
      molecularWeight: Math.round(molecularWeight * 1000) / 1000,
      atomCount: atoms.length,
      bondCount: bonds.length
    }
  }

  private generateFormula(atomCounts: Map<AtomType, number>): string {
    const order: AtomType[] = ['C', 'H', 'N', 'O', 'S', 'Cl']
    const formula: string[] = []
    
    order.forEach(type => {
      const count = atomCounts.get(type)
      if (count) {
        formula.push(type + (count > 1 ? this.getSubscript(count) : ''))
      }
    })
    
    atomCounts.forEach((count, type) => {
      if (!order.includes(type)) {
        formula.push(type + (count > 1 ? this.getSubscript(count) : ''))
      }
    })
    
    return formula.join('')
  }

  private getSubscript(num: number): string {
    const subscripts = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉']
    return num.toString().split('').map(d => subscripts[parseInt(d)]).join('')
  }

  clear(): void {
    this.clearSelection()
    this.atomRenderer.clear()
    this.bondRenderer.clear()
    this.atoms.clear()
    this.bonds.clear()
    this.atomIdCounter = 0
    this.bondIdCounter = 0
  }
}
