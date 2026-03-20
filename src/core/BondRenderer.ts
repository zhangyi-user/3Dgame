import * as THREE from 'three'
import type { Bond, BondType, Atom } from '../types'
import { BOND_CONFIGS } from '../config/atoms'

export class BondRenderer {
  private bondsGroup: THREE.Group
  private scene: THREE.Scene

  constructor(scene: THREE.Scene) {
    this.scene = scene
    this.bondsGroup = new THREE.Group()
    this.bondsGroup.name = 'bonds'
    this.scene.add(this.bondsGroup)
  }

  private createBondMesh(
    start: THREE.Vector3,
    end: THREE.Vector3,
    bondType: BondType
  ): THREE.Group {
    const group = new THREE.Group()
    const config = BOND_CONFIGS[bondType]
    
    const direction = new THREE.Vector3().subVectors(end, start)
    const bondRadius = config.radius
    
    const bondMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xaaaaaa,
      metalness: 0.3,
      roughness: 0.2,
      transparent: true,
      opacity: 0.85,
      clearcoat: 0.5,
      clearcoatRoughness: 0.1
    })

    if (config.count === 1) {
      const cylinder = this.createCylinder(start, end, bondRadius, bondMaterial)
      group.add(cylinder)
    } else {
      const perpendicular = this.getPerpendicularVector(direction)
      
      for (let i = 0; i < config.count; i++) {
        const offset = (i - (config.count - 1) / 2) * config.spacing
        const offsetVector = perpendicular.clone().multiplyScalar(offset)
        
        const adjustedStart = start.clone().add(offsetVector)
        const adjustedEnd = end.clone().add(offsetVector)
        
        const cylinder = this.createCylinder(adjustedStart, adjustedEnd, bondRadius, bondMaterial.clone())
        group.add(cylinder)
      }
    }

    return group
  }

  private createCylinder(
    start: THREE.Vector3,
    end: THREE.Vector3,
    radius: number,
    material: THREE.Material
  ): THREE.Mesh {
    const direction = new THREE.Vector3().subVectors(end, start)
    const length = direction.length()
    
    const geometry = new THREE.CylinderGeometry(radius, radius, length, 32)
    const mesh = new THREE.Mesh(geometry, material)
    
    mesh.position.copy(start.clone().add(end).multiplyScalar(0.5))
    
    const axis = new THREE.Vector3(0, 1, 0)
    const quaternion = new THREE.Quaternion().setFromUnitVectors(axis, direction.clone().normalize())
    mesh.quaternion.copy(quaternion)
    
    mesh.castShadow = true
    mesh.receiveShadow = true
    
    return mesh
  }

  private getPerpendicularVector(direction: THREE.Vector3): THREE.Vector3 {
    const normalized = direction.clone().normalize()
    let perpendicular: THREE.Vector3
    
    if (Math.abs(normalized.x) < 0.9) {
      perpendicular = new THREE.Vector3(1, 0, 0)
    } else {
      perpendicular = new THREE.Vector3(0, 1, 0)
    }
    
    perpendicular.cross(normalized).normalize()
    return perpendicular
  }

  addBond(bond: Bond, atoms: Map<string, Atom>): void {
    const atom1 = atoms.get(bond.atom1Id)
    const atom2 = atoms.get(bond.atom2Id)
    
    if (!atom1 || !atom2) return
    
    const start = new THREE.Vector3(atom1.position.x, atom1.position.y, atom1.position.z)
    const end = new THREE.Vector3(atom2.position.x, atom2.position.y, atom2.position.z)
    
    const mesh = this.createBondMesh(start, end, bond.type)
    mesh.userData = { bondId: bond.id }
    bond.meshes = mesh
    
    this.bondsGroup.add(mesh)
  }

  updateBond(bond: Bond, atoms: Map<string, Atom>): void {
    if (bond.meshes) {
      this.removeBond(bond)
      this.addBond(bond, atoms)
    }
  }

  removeBond(bond: Bond): void {
    if (bond.meshes) {
      this.bondsGroup.remove(bond.meshes)
      bond.meshes.traverse((child: THREE.Object3D) => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose()
          if (child.material instanceof THREE.Material) {
            child.material.dispose()
          }
        }
      })
      bond.meshes = undefined
    }
  }

  getBondsGroup(): THREE.Group {
    return this.bondsGroup
  }

  clear(): void {
    while (this.bondsGroup.children.length > 0) {
      const child = this.bondsGroup.children[0]
      this.bondsGroup.remove(child)
      if (child instanceof THREE.Group) {
        child.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose()
            if (obj.material instanceof THREE.Material) {
              obj.material.dispose()
            }
          }
        })
      }
    }
  }
}
