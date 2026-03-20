export type AtomType = 'H' | 'C' | 'N' | 'O' | 'S' | 'Cl';

export type BondType = 'single' | 'double' | 'triple';

export interface AtomData {
 id: string;
 type: AtomType;
 x: number;
 y: number;
 z: number;
}

export interface BondData {
 id: string;
 atom1Id: string;
 atom2Id: string;
 type: BondType;
}

export interface MoleculeData {
 name: string;
 atoms: AtomData[];
 bonds: BondData[];
}

export interface AtomConfig {
 color: number;
 radius: number;
 name: string;
}

export const ATOM_CONFIG: Record<AtomType, AtomConfig> = {
 H: { color: 0xffffff, radius: 0.53, name: '氢' },
 C: { color: 0x333333, radius: 0.77, name: '碳' },
 N: { color: 0x3050F8, radius: 0.75, name: '氮' },
 O: { color: 0xFF0D0D, radius: 0.73, name: '氧' },
 S: { color: 0xFFFF30, radius: 1.02, name: '硫' },
 Cl: { color: 0x1FF01F, radius: 0.99, name: '氯' },
};

export const BOND_LENGTH = 1.5;

export const PRESET_MOLECULES: MoleculeData[] = [
 {
 name: '水 (H₂O)',
 atoms: [
 { id: 'O1', type: 'O', x: 0, y: 0, z: 0 },
 { id: 'H1', type: 'H', x: -0.7, y: 0.5, z: 0 },
 { id: 'H2', type: 'H', x: 0.7, y: 0.5, z: 0 },
 ],
 bonds: [
 { id: 'b1', atom1Id: 'O1', atom2Id: 'H1', type: 'single' },
 { id: 'b2', atom1Id: 'O1', atom2Id: 'H2', type: 'single' },
 ],
 },
 {
 name: '甲烷 (CH₄)',
 atoms: [
 { id: 'C1', type: 'C', x: 0, y: 0, z: 0 },
 { id: 'H1', type: 'H', x: 0.7, y: 0.7, z: 0.7 },
 { id: 'H2', type: 'H', x: -0.7, y: -0.7, z: 0.7 },
 { id: 'H3', type: 'H', x: -0.7, y: 0.7, z: -0.7 },
 { id: 'H4', type: 'H', x: 0.7, y: -0.7, z: -0.7 },
 ],
 bonds: [
 { id: 'b1', atom1Id: 'C1', atom2Id: 'H1', type: 'single' },
 { id: 'b2', atom1Id: 'C1', atom2Id: 'H2', type: 'single' },
 { id: 'b3', atom1Id: 'C1', atom2Id: 'H3', type: 'single' },
 { id: 'b4', atom1Id: 'C1', atom2Id: 'H4', type: 'single' },
 ],
 },
 {
 name: '二氧化碳 (CO₂)',
 atoms: [
 { id: 'C1', type: 'C', x: 0, y: 0, z: 0 },
 { id: 'O1', type: 'O', x: -1.2, y: 0, z: 0 },
 { id: 'O2', type: 'O', x: 1.2, y: 0, z: 0 },
 ],
 bonds: [
 { id: 'b1', atom1Id: 'C1', atom2Id: 'O1', type: 'double' },
 { id: 'b2', atom1Id: 'C1', atom2Id: 'O2', type: 'double' },
 ],
 },
 {
 name: '苯环 (C₆H₆)',
 atoms: (() => {
 const atoms: AtomData[] = [];
 const radius = 1.4;
 for (let i = 0; i < 6; i++) {
 const angle = (i * Math.PI * 2) / 6;
 atoms.push({ id: `C${i + 1}`, type: 'C', x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, z: 0, }); atoms.push({ id: `H${i + 1}`, type: 'H', x: Math.cos(angle) * radius * 1.5, y: Math.sin(angle) * radius * 1.5, z: 0, }); } return atoms; })(), bonds: (() => { const bonds: BondData[] = []; for (let i = 0; i < 6; i++) { bonds.push({ id: `b${i + 1}`, atom1Id: `C${i + 1}`, atom2Id: `C${((i + 1) % 6) + 1}`, type: i % 2 === 0 ? 'double' : 'single', },
 { id: `bh${i + 1}`, atom1Id: `C${i + 1}`, atom2Id: `H${i + 1}`, type: 'single', }); } return bonds; })(), },
 {
 name: '乙醇 (C₂H₅OH)',
 atoms: [
 { id: 'C1', type: 'C', x: 0, y: 0, z: 0 },
 { id: 'C2', type: 'C', x: 1.5, y: 0, z: 0 },
 { id: 'O1', type: 'O', x: 2.5, y: 1, z: 0 },
 { id: 'H1', type: 'H', x: -0.5, y: 0.8, z: 0.8 },
 { id: 'H2', type: 'H', x: -0.5, y: -0.8, z: 0.8 },
 { id: 'H3', type: 'H', x: -0.5, y: 0, z: -0.8 },
 { id: 'H4', type: 'H', x: 1.5, y: 0.8, z: 0.8 },
 { id: 'H5', type: 'H', x: 1.5, y: -0.8, z: 0.8 },
 { id: 'H6', type: 'H', x: 2.5, y: 1.8, z: 0 },
 ],
 bonds: [
 { id: 'b1', atom1Id: 'C1', atom2Id: 'C2', type: 'single' },
 { id: 'b2', atom1Id: 'C2', atom2Id: 'O1', type: 'single' },
 { id: 'b3', atom1Id: 'C1', atom2Id: 'H1', type: 'single' },
 { id: 'b4', atom1Id: 'C1', atom2Id: 'H2', type: 'single' },
 { id: 'b5', atom1Id: 'C1', atom2Id: 'H3', type: 'single' },
 { id: 'b6', atom1Id: 'C2', atom2Id: 'H4', type: 'single' },
 { id: 'b7', atom1Id: 'C2', atom2Id: 'H5', type: 'single' },
 { id: 'b8', atom1Id: 'O1', atom2Id: 'H6', type: 'single' },
 ],
 },
];

export type DisplayMode = 'ball-stick' | 'space-filling' | 'wireframe';

export interface SelectionState {
 atoms: string[];
 bonds: string[];
}

export interface Measurement {
 id?: string;
 type: 'distance' | 'angle';
 atoms: string[];
 value: number;
}

