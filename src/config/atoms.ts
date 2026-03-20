import type { AtomConfig, AtomType } from '../types'

export const ATOM_CONFIGS: Record<AtomType, AtomConfig> = {
  H: {
    symbol: 'H',
    name: '氢',
    color: 0xffffff,
    vanDerWaalsRadius: 1.2,
    atomicMass: 1.008
  },
  C: {
    symbol: 'C',
    name: '碳',
    color: 0x404040,
    vanDerWaalsRadius: 1.7,
    atomicMass: 12.011
  },
  N: {
    symbol: 'N',
    name: '氮',
    color: 0x3050f8,
    vanDerWaalsRadius: 1.55,
    atomicMass: 14.007
  },
  O: {
    symbol: 'O',
    name: '氧',
    color: 0xff0d0d,
    vanDerWaalsRadius: 1.52,
    atomicMass: 15.999
  },
  S: {
    symbol: 'S',
    name: '硫',
    color: 0xffff30,
    vanDerWaalsRadius: 1.8,
    atomicMass: 32.065
  },
  Cl: {
    symbol: 'Cl',
    name: '氯',
    color: 0x1ff01f,
    vanDerWaalsRadius: 1.75,
    atomicMass: 35.453
  }
}

export const BOND_CONFIGS = {
  single: {
    count: 1,
    spacing: 0,
    radius: 0.1
  },
  double: {
    count: 2,
    spacing: 0.15,
    radius: 0.08
  },
  triple: {
    count: 3,
    spacing: 0.12,
    radius: 0.06
  }
}

export const AUTO_BOND_THRESHOLD = 2.0

export const ATOM_SCALE = 0.3
