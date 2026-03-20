import * as THREE from 'three'
import type { AtomType, Atom } from '../types'
import { ATOM_CONFIGS, ATOM_SCALE } from '../config/atoms'

export class AtomRenderer {
  private atomsGroup: THREE.Group
  private glowGroup: THREE.Group
  private scene: THREE.Scene

  constructor(scene: THREE.Scene) {
    this.scene = scene
    this.atomsGroup = new THREE.Group()
    this.atomsGroup.name = 'atoms'
    this.glowGroup = new THREE.Group()
    this.glowGroup.name = 'atomGlows'
    this.scene.add(this.atomsGroup)
    this.scene.add(this.glowGroup)
  }

  createAtomMesh(type: AtomType, position: THREE.Vector3): { mesh: THREE.Mesh; glowMesh: THREE.Mesh } {
    const config = ATOM_CONFIGS[type]
    const radius = config.vanDerWaalsRadius * ATOM_SCALE

    const geometry = new THREE.SphereGeometry(radius, 64, 64)
    
    const material = new THREE.MeshPhysicalMaterial({
      color: config.color,
      metalness: 0.1,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
      envMapIntensity: 1.0,
      transparent: false
    })

    const mesh = new THREE.Mesh(geometry, material)
    mesh.position.copy(position)
    mesh.castShadow = true
    mesh.receiveShadow = true
    mesh.userData = { type: 'atom', atomType: type }

    const glowGeometry = new THREE.SphereGeometry(radius * 1.3, 32, 32)
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: config.color,
      transparent: true,
      opacity: 0,
      side: THREE.BackSide
    })
    const glowMesh = new THREE.Mesh(glowGeometry, glowMaterial)
    glowMesh.position.copy(position)
    glowMesh.userData = { type: 'glow' }

    return { mesh, glowMesh }
  }

  addAtom(atom: Atom): void {
    const position = new THREE.Vector3(atom.position.x, atom.position.y, atom.position.z)
    const { mesh, glowMesh } = this.createAtomMesh(atom.type, position)
    
    atom.mesh = mesh
    atom.glowMesh = glowMesh
    
    this.atomsGroup.add(mesh)
    this.glowGroup.add(glowMesh)
  }

  removeAtom(atom: Atom): void {
    if (atom.mesh) {
      this.atomsGroup.remove(atom.mesh)
      atom.mesh.geometry.dispose()
      ;(atom.mesh.material as THREE.Material).dispose()
    }
    if (atom.glowMesh) {
      this.glowGroup.remove(atom.glowMesh)
      atom.glowMesh.geometry.dispose()
      ;(atom.glowMesh.material as THREE.Material).dispose()
    }
  }

  updateAtomPosition(atom: Atom): void {
    if (atom.mesh) {
      atom.mesh.position.set(atom.position.x, atom.position.y, atom.position.z)
    }
    if (atom.glowMesh) {
      atom.glowMesh.position.set(atom.position.x, atom.position.y, atom.position.z)
    }
  }

  setAtomSelected(atom: Atom, selected: boolean): void {
    if (atom.glowMesh) {
      const material = atom.glowMesh.material as THREE.MeshBasicMaterial
      material.opacity = selected ? 0.4 : 0
    }
  }

  setDisplayMode(mode: 'ball-stick' | 'space-filling' | 'wireframe'): void {
    this.atomsGroup.children.forEach(child => {
      const mesh = child as THREE.Mesh
      const material = mesh.material as THREE.MeshPhysicalMaterial
      
      if (mode === 'wireframe') {
        material.wireframe = true
        material.transparent = true
        material.opacity = 0.8
      } else {
        material.wireframe = false
        material.transparent = false
        material.opacity = 1
      }

      if (mode === 'space-filling') {
        mesh.scale.setScalar(1.5)
      } else {
        mesh.scale.setScalar(1)
      }
    })
  }

  getAtomsGroup(): THREE.Group {
    return this.atomsGroup
  }

  clear(): void {
    while (this.atomsGroup.children.length > 0) {
      const child = this.atomsGroup.children[0]
      this.atomsGroup.remove(child)
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose()
        ;(child.material as THREE.Material).dispose()
      }
    }
    while (this.glowGroup.children.length > 0) {
      const child = this.glowGroup.children[0]
      this.glowGroup.remove(child)
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose()
        ;(child.material as THREE.Material).dispose()
      }
    }
  }
}
