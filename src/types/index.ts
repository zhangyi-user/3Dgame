import type * as THREE from 'three'

export type AtomType = 'H' | 'C' | 'N' | 'O' | 'S' | 'Cl'

export type BondType = 'single' | 'double' | 'triple'

export type DisplayMode = 'ball-stick' | 'space-filling' | 'wireframe'

export interface AtomConfig {
  symbol: AtomType
  name: string
  color: number
  vanDerWaalsRadius: number
  atomicMass: number
}

export interface Atom {
  id: string
  type: AtomType
  position: { x: number; y: number; z: number }
  mesh?: THREE.Mesh
  glowMesh?: THREE.Mesh
}

export interface Bond {
  id: string
  atom1Id: string
  atom2Id: string
  type: BondType
  meshes?: THREE.Group
}

export interface MoleculeData {
  name: string
  atoms: Array<{
    type: AtomType
    position: { x: number; y: number; z: number }
  }>
  bonds: Array<{
    atom1Index: number
    atom2Index: number
    type: BondType
  }>
}

export interface MoleculeInfo {
  formula: string
  molecularWeight: number
  atomCount: number
  bondCount: number
}

export interface Measurement {
  type: 'distance' | 'angle'
  atomIds: string[]
  value: number
  labelMesh?: THREE.Sprite
}
