import type { MoleculeData } from '../types'

export const PRESET_MOLECULES: MoleculeData[] = [
  {
    name: '水 (H₂O)',
    atoms: [
      { type: 'O', position: { x: 0, y: 0, z: 0 } },
      { type: 'H', position: { x: 0.96, y: 0, z: 0 } },
      { type: 'H', position: { x: -0.24, y: 0.93, z: 0 } }
    ],
    bonds: [
      { atom1Index: 0, atom2Index: 1, type: 'single' },
      { atom1Index: 0, atom2Index: 2, type: 'single' }
    ]
  },
  {
    name: '甲烷 (CH₄)',
    atoms: [
      { type: 'C', position: { x: 0, y: 0, z: 0 } },
      { type: 'H', position: { x: 1.09, y: 0, z: 0 } },
      { type: 'H', position: { x: -0.36, y: 1.03, z: 0 } },
      { type: 'H', position: { x: -0.36, y: -0.51, z: 0.89 } },
      { type: 'H', position: { x: -0.36, y: -0.51, z: -0.89 } }
    ],
    bonds: [
      { atom1Index: 0, atom2Index: 1, type: 'single' },
      { atom1Index: 0, atom2Index: 2, type: 'single' },
      { atom1Index: 0, atom2Index: 3, type: 'single' },
      { atom1Index: 0, atom2Index: 4, type: 'single' }
    ]
  },
  {
    name: '二氧化碳 (CO₂)',
    atoms: [
      { type: 'C', position: { x: 0, y: 0, z: 0 } },
      { type: 'O', position: { x: 1.16, y: 0, z: 0 } },
      { type: 'O', position: { x: -1.16, y: 0, z: 0 } }
    ],
    bonds: [
      { atom1Index: 0, atom2Index: 1, type: 'double' },
      { atom1Index: 0, atom2Index: 2, type: 'double' }
    ]
  },
  {
    name: '苯环 (C₆H₆)',
    atoms: [
      { type: 'C', position: { x: 1.4, y: 0, z: 0 } },
      { type: 'C', position: { x: 0.7, y: 1.21, z: 0 } },
      { type: 'C', position: { x: -0.7, y: 1.21, z: 0 } },
      { type: 'C', position: { x: -1.4, y: 0, z: 0 } },
      { type: 'C', position: { x: -0.7, y: -1.21, z: 0 } },
      { type: 'C', position: { x: 0.7, y: -1.21, z: 0 } },
      { type: 'H', position: { x: 2.5, y: 0, z: 0 } },
      { type: 'H', position: { x: 1.25, y: 2.16, z: 0 } },
      { type: 'H', position: { x: -1.25, y: 2.16, z: 0 } },
      { type: 'H', position: { x: -2.5, y: 0, z: 0 } },
      { type: 'H', position: { x: -1.25, y: -2.16, z: 0 } },
      { type: 'H', position: { x: 1.25, y: -2.16, z: 0 } }
    ],
    bonds: [
      { atom1Index: 0, atom2Index: 1, type: 'double' },
      { atom1Index: 1, atom2Index: 2, type: 'single' },
      { atom1Index: 2, atom2Index: 3, type: 'double' },
      { atom1Index: 3, atom2Index: 4, type: 'single' },
      { atom1Index: 4, atom2Index: 5, type: 'double' },
      { atom1Index: 5, atom2Index: 0, type: 'single' },
      { atom1Index: 0, atom2Index: 6, type: 'single' },
      { atom1Index: 1, atom2Index: 7, type: 'single' },
      { atom1Index: 2, atom2Index: 8, type: 'single' },
      { atom1Index: 3, atom2Index: 9, type: 'single' },
      { atom1Index: 4, atom2Index: 10, type: 'single' },
      { atom1Index: 5, atom2Index: 11, type: 'single' }
    ]
  },
  {
    name: '乙醇 (C₂H₅OH)',
    atoms: [
      { type: 'C', position: { x: 0, y: 0, z: 0 } },
      { type: 'C', position: { x: 1.54, y: 0, z: 0 } },
      { type: 'O', position: { x: 2.14, y: 1.4, z: 0 } },
      { type: 'H', position: { x: -0.36, y: 1.02, z: 0 } },
      { type: 'H', position: { x: -0.36, y: -0.51, z: 0.88 } },
      { type: 'H', position: { x: -0.36, y: -0.51, z: -0.88 } },
      { type: 'H', position: { x: 1.9, y: -0.51, z: 0.88 } },
      { type: 'H', position: { x: 1.9, y: -0.51, z: -0.88 } },
      { type: 'H', position: { x: 3.1, y: 1.4, z: 0 } }
    ],
    bonds: [
      { atom1Index: 0, atom2Index: 1, type: 'single' },
      { atom1Index: 1, atom2Index: 2, type: 'single' },
      { atom1Index: 0, atom2Index: 3, type: 'single' },
      { atom1Index: 0, atom2Index: 4, type: 'single' },
      { atom1Index: 0, atom2Index: 5, type: 'single' },
      { atom1Index: 1, atom2Index: 6, type: 'single' },
      { atom1Index: 1, atom2Index: 7, type: 'single' },
      { atom1Index: 2, atom2Index: 8, type: 'single' }
    ]
  }
]
