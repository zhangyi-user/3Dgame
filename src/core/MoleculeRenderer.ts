import * as THREE from 'three'
import type { AtomData, BondData, AtomType, DisplayMode } from '../types/molecule'
import { ATOM_CONFIGS, BOND_CONFIG } from '../types/molecule'
import type { SceneManager } from './SceneManager'

interface AtomMesh extends THREE.Mesh {
  userData: { atomId: string; type: AtomType }
}

interface BondMesh extends THREE.Group {
  userData: { bondId: string; atomId1: string; atomId2: string }
}

export class MoleculeRenderer {
  private sceneManager: SceneManager
  private atomGroup: THREE.Group
  private bondGroup: THREE.Group
  private atoms: Map<string, AtomMesh> = new Map()
  private bonds: Map<string, BondMesh> = new Map()
  private displayMode: DisplayMode = 'ballAndStick'
  private selectionOutline: THREE.Group | null = null
  private multiSelectionOutlines: Map<string, THREE.Group> = new Map()

  constructor(sceneManager: SceneManager) {
    this.sceneManager = sceneManager
    this.atomGroup = new THREE.Group()
    this.bondGroup = new THREE.Group()
    this.sceneManager.scene.add(this.atomGroup)
    this.sceneManager.scene.add(this.bondGroup)
  }

  createAtom(atomData: AtomData): AtomMesh {
    const config = ATOM_CONFIGS[atomData.type]
    let radius = config.radius
    
    if (this.displayMode === 'spaceFilling') {
      radius = config.vdwRadius * 0.3
    }
    
    const geometry = new THREE.SphereGeometry(radius, 32, 32)
    const material = new THREE.MeshPhysicalMaterial({
      color: config.color,
      metalness: 0.2,
      roughness: 0.3,
      clearcoat: 0.8,
      clearcoatRoughness: 0.1,
      reflectivity: 0.5
    })
    
    const mesh = new THREE.Mesh(geometry, material) as unknown as AtomMesh
    mesh.position.set(atomData.position.x, atomData.position.y, atomData.position.z)
    mesh.castShadow = true
    mesh.receiveShadow = true
    mesh.userData = { atomId: atomData.id, type: atomData.type }
    
    this.atomGroup.add(mesh)
    this.atoms.set(atomData.id, mesh)
    
    return mesh
  }

  updateAtomPosition(atomId: string, position: { x: number; y: number; z: number }): void {
    const atom = this.atoms.get(atomId)
    if (atom) {
      atom.position.set(position.x, position.y, position.z)
    }
  }

  removeAtom(atomId: string): void {
    const atom = this.atoms.get(atomId)
    if (atom) {
      this.atomGroup.remove(atom)
      atom.geometry.dispose()
      ;(atom.material as THREE.Material).dispose()
      this.atoms.delete(atomId)
    }
    this.removeMultiSelectionHighlight(atomId)
  }

  createBond(bondData: BondData, atom1: AtomData, atom2: AtomData): BondMesh {
    const group = new THREE.Group() as BondMesh
    group.userData = {
      bondId: bondData.id,
      atomId1: bondData.atomId1,
      atomId2: bondData.atomId2
    }
    
    const start = new THREE.Vector3(atom1.position.x, atom1.position.y, atom1.position.z)
    const end = new THREE.Vector3(atom2.position.x, atom2.position.y, atom2.position.z)
    const distance = start.distanceTo(end)
    
    const bondRadius = this.displayMode === 'wireframe' ? 0.02 : BOND_CONFIG.radius
    
    const createCylinder = (offset: number = 0): THREE.Mesh => {
      const geometry = new THREE.CylinderGeometry(bondRadius, bondRadius, distance, 16)
      const material = new THREE.MeshPhysicalMaterial({
        color: BOND_CONFIG.colors.single,
        metalness: 0.1,
        roughness: 0.1,
        transmission: 0.6,
        thickness: 0.5,
        transparent: true,
        opacity: 0.9
      })
      
      const mesh = new THREE.Mesh(geometry, material)
      mesh.castShadow = true
      mesh.receiveShadow = true
      
      if (offset !== 0) {
        mesh.position.x = offset
      }
      
      return mesh
    }
    
    const direction = new THREE.Vector3().subVectors(end, start).normalize()
    const axis = new THREE.Vector3(0, 1, 0)
    const quaternion = new THREE.Quaternion().setFromUnitVectors(axis, direction)
    
    if (bondData.type === 1) {
      const cylinder = createCylinder()
      cylinder.setRotationFromQuaternion(quaternion)
      cylinder.position.copy(start).add(direction.multiplyScalar(distance / 2))
      group.add(cylinder)
    } else if (bondData.type === 2) {
      const offset = bondRadius * 2.5
      const cylinder1 = createCylinder(-offset)
      const cylinder2 = createCylinder(offset)
      
      const perp = new THREE.Vector3(1, 0, 0).applyQuaternion(quaternion)
      const midPoint = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5)
      
      cylinder1.setRotationFromQuaternion(quaternion)
      cylinder2.setRotationFromQuaternion(quaternion)
      
      cylinder1.position.copy(midPoint).add(perp.clone().multiplyScalar(-offset))
      cylinder2.position.copy(midPoint).add(perp.clone().multiplyScalar(offset))
      
      group.add(cylinder1)
      group.add(cylinder2)
    } else if (bondData.type === 3) {
      const offset = bondRadius * 2.5
      const cylinder1 = createCylinder(0)
      const cylinder2 = createCylinder(-offset)
      const cylinder3 = createCylinder(offset)
      
      const perp = new THREE.Vector3(1, 0, 0).applyQuaternion(quaternion)
      const midPoint = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5)
      
      cylinder1.setRotationFromQuaternion(quaternion)
      cylinder2.setRotationFromQuaternion(quaternion)
      cylinder3.setRotationFromQuaternion(quaternion)
      
      cylinder1.position.copy(midPoint)
      cylinder2.position.copy(midPoint).add(perp.clone().multiplyScalar(-offset))
      cylinder3.position.copy(midPoint).add(perp.clone().multiplyScalar(offset))
      
      group.add(cylinder1)
      group.add(cylinder2)
      group.add(cylinder3)
    }
    
    this.bondGroup.add(group)
    this.bonds.set(bondData.id, group)
    
    return group
  }

  updateBond(bondData: BondData, atom1: AtomData, atom2: AtomData): void {
    this.removeBond(bondData.id)
    this.createBond(bondData, atom1, atom2)
  }

  removeBond(bondId: string): void {
    const bond = this.bonds.get(bondId)
    if (bond) {
      bond.children.forEach(child => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose()
          ;(child.material as THREE.Material).dispose()
        }
      })
      this.bondGroup.remove(bond)
      this.bonds.delete(bondId)
    }
  }

  clear(): void {
    this.atoms.forEach(atom => {
      atom.geometry.dispose()
      ;(atom.material as THREE.Material).dispose()
    })
    this.bonds.forEach(bond => {
      bond.children.forEach(child => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose()
          ;(child.material as THREE.Material).dispose()
        }
      })
    })
    this.atomGroup.clear()
    this.bondGroup.clear()
    this.atoms.clear()
    this.bonds.clear()
    this.clearMultiSelectionHighlight()
  }

  setDisplayMode(mode: DisplayMode): void {
    this.displayMode = mode
  }

  highlightAtom(atomId: string | null): void {
    if (this.selectionOutline) {
      this.sceneManager.scene.remove(this.selectionOutline)
      this.selectionOutline = null
    }
    
    if (atomId) {
      const atom = this.atoms.get(atomId)
      if (atom) {
        const config = ATOM_CONFIGS[atom.userData.type]
        const radius = this.displayMode === 'spaceFilling' 
          ? config.vdwRadius * 0.3 
          : config.radius
        
        const geometry = new THREE.SphereGeometry(radius * 1.15, 32, 32)
        const material = new THREE.MeshBasicMaterial({
          color: 0xffff00,
          transparent: true,
          opacity: 0.3,
          wireframe: true
        })
        
        this.selectionOutline = new THREE.Group()
        const outlineMesh = new THREE.Mesh(geometry, material)
        this.selectionOutline.add(outlineMesh)
        this.selectionOutline.position.copy(atom.position)
        this.sceneManager.scene.add(this.selectionOutline)
      }
    }
  }

  highlightMultipleAtoms(atomIds: string[]): void {
    this.clearMultiSelectionHighlight()
    
    atomIds.forEach(atomId => {
      const atom = this.atoms.get(atomId)
      if (atom) {
        const config = ATOM_CONFIGS[atom.userData.type]
        const radius = this.displayMode === 'spaceFilling' 
          ? config.vdwRadius * 0.3 
          : config.radius
        
        const geometry = new THREE.SphereGeometry(radius * 1.15, 32, 32)
        const material = new THREE.MeshBasicMaterial({
          color: 0x00ff00,
          transparent: true,
          opacity: 0.3,
          wireframe: true
        })
        
        const outline = new THREE.Group()
        const outlineMesh = new THREE.Mesh(geometry, material)
        outline.add(outlineMesh)
        outline.position.copy(atom.position)
        
        this.sceneManager.scene.add(outline)
        this.multiSelectionOutlines.set(atomId, outline)
      }
    })
  }

  clearMultiSelectionHighlight(): void {
    this.multiSelectionOutlines.forEach(outline => {
      this.sceneManager.scene.remove(outline)
    })
    this.multiSelectionOutlines.clear()
  }

  removeMultiSelectionHighlight(atomId: string): void {
    const outline = this.multiSelectionOutlines.get(atomId)
    if (outline) {
      this.sceneManager.scene.remove(outline)
      this.multiSelectionOutlines.delete(atomId)
    }
  }

  getAtomMesh(atomId: string): AtomMesh | undefined {
    return this.atoms.get(atomId)
  }

  getBondMesh(bondId: string): BondMesh | undefined {
    return this.bonds.get(bondId)
  }

  getAllAtoms(): AtomMesh[] {
    return Array.from(this.atoms.values())
  }

  raycastAtom(normalizedX: number, normalizedY: number): AtomMesh | null {
    const raycaster = new THREE.Raycaster()
    raycaster.setFromCamera(
      new THREE.Vector2(normalizedX, normalizedY),
      this.sceneManager.camera
    )
    
    const intersects = raycaster.intersectObjects(this.atomGroup.children)
    if (intersects.length > 0) {
      return intersects[0].object as AtomMesh
    }
    return null
  }

  getAtomWorldPosition(atomId: string): THREE.Vector3 | null {
    const atom = this.atoms.get(atomId)
    if (atom) {
      return atom.position.clone()
    }
    return null
  }

  updateAtomVisuals(): void {
    this.atoms.forEach((mesh) => {
      const config = ATOM_CONFIGS[mesh.userData.type]
      let radius = config.radius
      
      if (this.displayMode === 'spaceFilling') {
        radius = config.vdwRadius * 0.3
      }
      
      mesh.geometry.dispose()
      mesh.geometry = new THREE.SphereGeometry(radius, 32, 32)
      
      if (this.displayMode === 'wireframe') {
        ;(mesh.material as THREE.MeshPhysicalMaterial).wireframe = true
      } else {
        ;(mesh.material as THREE.MeshPhysicalMaterial).wireframe = false
      }
    })
  }
}
