export type AtomType = 'H' | 'C' | 'N' | 'O' | 'S' | 'Cl'

export type BondType = 1 | 2 | 3

export interface AtomData {
  id: string
  type: AtomType
  position: { x: number; y: number; z: number }
}

export interface BondData {
  id: string
  atomId1: string
  atomId2: string
  type: BondType
}

export interface MoleculeData {
  name: string
  atoms: AtomData[]
  bonds: BondData[]
}

export interface AtomConfig {
  symbol: AtomType
  name: string
  color: number
  radius: number
  vdwRadius: number
  mass: number
}

export const ATOM_CONFIGS: Record<AtomType, AtomConfig> = {
  H: {
    symbol: 'H',
    name: '氢',
    color: 0xFFFFFF,
    radius: 0.3,
    vdwRadius: 1.2,
    mass: 1.008
  },
  C: {
    symbol: 'C',
    name: '碳',
    color: 0x333333,
    radius: 0.5,
    vdwRadius: 1.7,
    mass: 12.011
  },
  N: {
    symbol: 'N',
    name: '氮',
    color: 0x3050F8,
    radius: 0.48,
    vdwRadius: 1.55,
    mass: 14.007
  },
  O: {
    symbol: 'O',
    name: '氧',
    color: 0xFF0D0D,
    radius: 0.46,
    vdwRadius: 1.52,
    mass: 15.999
  },
  S: {
    symbol: 'S',
    name: '硫',
    color: 0xFFFF30,
    radius: 0.6,
    vdwRadius: 1.8,
    mass: 32.065
  },
  Cl: {
    symbol: 'Cl',
    name: '氯',
    color: 0x1FF01F,
    radius: 0.65,
    vdwRadius: 1.75,
    mass: 35.453
  }
}

export const BOND_CONFIG = {
  radius: 0.1,
  distanceThreshold: 2.0,
  colors: {
    single: 0x888888,
    double: 0x888888,
    triple: 0x888888
  }
}

export const DISPLAY_MODES = {
  ballAndStick: 'ballAndStick',
  spaceFilling: 'spaceFilling',
  wireframe: 'wireframe'
} as const

export type DisplayMode = typeof DISPLAY_MODES[keyof typeof DISPLAY_MODES]

export const PRESET_MOLECULES: MoleculeData[] = [
  {
    name: '水 (H₂O)',
    atoms: [
      { id: 'o1', type: 'O', position: { x: 0, y: 0, z: 0 } },
      { id: 'h1', type: 'H', position: { x: 0.96, y: 0, z: 0 } },
      { id: 'h2', type: 'H', position: { x: -0.24, y: 0.93, z: 0 } }
    ],
    bonds: [
      { id: 'b1', atomId1: 'o1', atomId2: 'h1', type: 1 },
      { id: 'b2', atomId1: 'o1', atomId2: 'h2', type: 1 }
    ]
  },
  {
    name: '甲烷 (CH₄)',
    atoms: [
      { id: 'c1', type: 'C', position: { x: 0, y: 0, z: 0 } },
      { id: 'h1', type: 'H', position: { x: 0.63, y: 0.63, z: 0.63 } },
      { id: 'h2', type: 'H', position: { x: -0.63, y: -0.63, z: 0.63 } },
      { id: 'h3', type: 'H', position: { x: -0.63, y: 0.63, z: -0.63 } },
      { id: 'h4', type: 'H', position: { x: 0.63, y: -0.63, z: -0.63 } }
    ],
    bonds: [
      { id: 'b1', atomId1: 'c1', atomId2: 'h1', type: 1 },
      { id: 'b2', atomId1: 'c1', atomId2: 'h2', type: 1 },
      { id: 'b3', atomId1: 'c1', atomId2: 'h3', type: 1 },
      { id: 'b4', atomId1: 'c1', atomId2: 'h4', type: 1 }
    ]
  },
  {
    name: '二氧化碳 (CO₂)',
    atoms: [
      { id: 'c1', type: 'C', position: { x: 0, y: 0, z: 0 } },
      { id: 'o1', type: 'O', position: { x: 1.16, y: 0, z: 0 } },
      { id: 'o2', type: 'O', position: { x: -1.16, y: 0, z: 0 } }
    ],
    bonds: [
      { id: 'b1', atomId1: 'c1', atomId2: 'o1', type: 2 },
      { id: 'b2', atomId1: 'c1', atomId2: 'o2', type: 2 }
    ]
  },
  {
    name: '苯环 (C₆H₆)',
    atoms: [
      { id: 'c1', type: 'C', position: { x: 1.39, y: 0, z: 0 } },
      { id: 'c2', type: 'C', position: { x: 0.695, y: 1.204, z: 0 } },
      { id: 'c3', type: 'C', position: { x: -0.695, y: 1.204, z: 0 } },
      { id: 'c4', type: 'C', position: { x: -1.39, y: 0, z: 0 } },
      { id: 'c5', type: 'C', position: { x: -0.695, y: -1.204, z: 0 } },
      { id: 'c6', type: 'C', position: { x: 0.695, y: -1.204, z: 0 } },
      { id: 'h1', type: 'H', position: { x: 2.47, y: 0, z: 0 } },
      { id: 'h2', type: 'H', position: { x: 1.235, y: 2.14, z: 0 } },
      { id: 'h3', type: 'H', position: { x: -1.235, y: 2.14, z: 0 } },
      { id: 'h4', type: 'H', position: { x: -2.47, y: 0, z: 0 } },
      { id: 'h5', type: 'H', position: { x: -1.235, y: -2.14, z: 0 } },
      { id: 'h6', type: 'H', position: { x: 1.235, y: -2.14, z: 0 } }
    ],
    bonds: [
      { id: 'b1', atomId1: 'c1', atomId2: 'c2', type: 1 },
      { id: 'b2', atomId1: 'c2', atomId2: 'c3', type: 2 },
      { id: 'b3', atomId1: 'c3', atomId2: 'c4', type: 1 },
      { id: 'b4', atomId1: 'c4', atomId2: 'c5', type: 2 },
      { id: 'b5', atomId1: 'c5', atomId2: 'c6', type: 1 },
      { id: 'b6', atomId1: 'c6', atomId2: 'c1', type: 2 },
      { id: 'b7', atomId1: 'c1', atomId2: 'h1', type: 1 },
      { id: 'b8', atomId1: 'c2', atomId2: 'h2', type: 1 },
      { id: 'b9', atomId1: 'c3', atomId2: 'h3', type: 1 },
      { id: 'b10', atomId1: 'c4', atomId2: 'h4', type: 1 },
      { id: 'b11', atomId1: 'c5', atomId2: 'h5', type: 1 },
      { id: 'b12', atomId1: 'c6', atomId2: 'h6', type: 1 }
    ]
  },
  {
    name: '乙醇 (C₂H₅OH)',
    atoms: [
      { id: 'c1', type: 'C', position: { x: -0.8, y: 0, z: 0 } },
      { id: 'c2', type: 'C', position: { x: 0.7, y: 0, z: 0 } },
      { id: 'o1', type: 'O', position: { x: 1.4, y: 1.2, z: 0 } },
      { id: 'h1', type: 'H', position: { x: -1.1, y: 0.5, z: 0.9 } },
      { id: 'h2', type: 'H', position: { x: -1.1, y: 0.5, z: -0.9 } },
      { id: 'h3', type: 'H', position: { x: -1.1, y: -1.0, z: 0 } },
      { id: 'h4', type: 'H', position: { x: 1.0, y: -0.5, z: 0.9 } },
      { id: 'h5', type: 'H', position: { x: 1.0, y: -0.5, z: -0.9 } },
      { id: 'h6', type: 'H', position: { x: 2.35, y: 1.0, z: 0 } }
    ],
    bonds: [
      { id: 'b1', atomId1: 'c1', atomId2: 'c2', type: 1 },
      { id: 'b2', atomId1: 'c2', atomId2: 'o1', type: 1 },
      { id: 'b3', atomId1: 'c1', atomId2: 'h1', type: 1 },
      { id: 'b4', atomId1: 'c1', atomId2: 'h2', type: 1 },
      { id: 'b5', atomId1: 'c1', atomId2: 'h3', type: 1 },
      { id: 'b6', atomId1: 'c2', atomId2: 'h4', type: 1 },
      { id: 'b7', atomId1: 'c2', atomId2: 'h5', type: 1 },
      { id: 'b8', atomId1: 'o1', atomId2: 'h6', type: 1 }
    ]
  }
]
