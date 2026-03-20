import type { AtomData, BondData, AtomType, MoleculeData } from '../types/molecule'
import { ATOM_CONFIGS } from '../types/molecule'

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9)
}

export function calculateDistance(atom1: AtomData, atom2: AtomData): number {
  const dx = atom1.position.x - atom2.position.x
  const dy = atom1.position.y - atom2.position.y
  const dz = atom1.position.z - atom2.position.z
  return Math.sqrt(dx * dx + dy * dy + dz * dz)
}

export function calculateMolecularFormula(atoms: AtomData[]): string {
  const counts: Record<AtomType, number> = {
    H: 0, C: 0, N: 0, O: 0, S: 0, Cl: 0
  }
  
  atoms.forEach(atom => {
    counts[atom.type]++
  })
  
  let formula = ''
  
  if (counts.C > 0) formula += `C${counts.C > 1 ? counts.C : ''}`
  if (counts.H > 0) formula += `H${counts.H > 1 ? counts.H : ''}`
  if (counts.N > 0) formula += `N${counts.N > 1 ? counts.N : ''}`
  if (counts.O > 0) formula += `O${counts.O > 1 ? counts.O : ''}`
  if (counts.S > 0) formula += `S${counts.S > 1 ? counts.S : ''}`
  if (counts.Cl > 0) formula += `Cl${counts.Cl > 1 ? counts.Cl : ''}`
  
  return formula || '空'
}

export function calculateMolecularWeight(atoms: AtomData[]): number {
  return atoms.reduce((total, atom) => {
    return total + ATOM_CONFIGS[atom.type].mass
  }, 0)
}

export function autoDetectBonds(atoms: AtomData[], threshold: number = 2.0): BondData[] {
  const bonds: BondData[] = []
  const processed = new Set<string>()
  
  for (let i = 0; i < atoms.length; i++) {
    for (let j = i + 1; j < atoms.length; j++) {
      const atom1 = atoms[i]
      const atom2 = atoms[j]
      const distance = calculateDistance(atom1, atom2)
      
      if (distance <= threshold) {
        const bondId = generateId()
        bonds.push({
          id: bondId,
          atomId1: atom1.id,
          atomId2: atom2.id,
          type: 1
        })
        processed.add(`${atom1.id}-${atom2.id}`)
      }
    }
  }
  
  return bonds
}

export function calculateBondAngle(
  centerAtom: AtomData,
  atom1: AtomData,
  atom2: AtomData
): number {
  const v1 = {
    x: atom1.position.x - centerAtom.position.x,
    y: atom1.position.y - centerAtom.position.y,
    z: atom1.position.z - centerAtom.position.z
  }
  const v2 = {
    x: atom2.position.x - centerAtom.position.x,
    y: atom2.position.y - centerAtom.position.y,
    z: atom2.position.z - centerAtom.position.z
  }
  
  const dot = v1.x * v2.x + v1.y * v2.y + v1.z * v2.z
  const mag1 = Math.sqrt(v1.x * v1.x + v1.y * v1.y + v1.z * v1.z)
  const mag2 = Math.sqrt(v2.x * v2.x + v2.y * v2.y + v2.z * v2.z)
  
  if (mag1 === 0 || mag2 === 0) return 0
  
  const cosAngle = dot / (mag1 * mag2)
  const clampedCos = Math.max(-1, Math.min(1, cosAngle))
  return Math.acos(clampedCos) * (180 / Math.PI)
}

export function exportToJSON(molecule: MoleculeData): string {
  return JSON.stringify(molecule, null, 2)
}

export function importFromJSON(json: string): MoleculeData | null {
  try {
    const data = JSON.parse(json)
    if (data.atoms && data.bonds && Array.isArray(data.atoms) && Array.isArray(data.bonds)) {
      return data as MoleculeData
    }
    return null
  } catch {
    return null
  }
}

export function getAtomNeighbors(atomId: string, bonds: BondData[]): string[] {
  const neighbors: string[] = []
  bonds.forEach(bond => {
    if (bond.atomId1 === atomId) {
      neighbors.push(bond.atomId2)
    } else if (bond.atomId2 === atomId) {
      neighbors.push(bond.atomId1)
    }
  })
  return neighbors
}
