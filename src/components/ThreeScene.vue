<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { AtomType, BondType, MoleculeData, ATOM_CONFIG, DisplayMode, SelectionState, Measurement } from '../types';
const containerRef = ref<HTMLDivElement | null>(null);
let scene: THREE.Scene;
let camera: THREE.PerspectiveCamera;
let renderer: THREE.WebGLRenderer;
let controls: OrbitControls;
let animationId: number;
let stars: THREE.Points;
const atomMeshes = new Map<string, THREE.Mesh>();
const bondMeshes = new Map<string, THREE.Group>();
const selectionState = ref<SelectionState>({ atoms: [], bonds: [] });
const displayMode = ref<DisplayMode>('ball-stick');
const measurements = ref<Measurement[]>([]);
const measurementLabels = new Map<string, THREE.Group>();
const selectedAtomType = ref<AtomType>('C');
const bondThreshold = ref(2.0);
const isDragging = ref(false);
const isRotating = ref(false);
const transformMode = ref<'move' | 'rotate'>('move');
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const lastMousePos = new THREE.Vector2();
const emit = defineEmits<{
 (e: 'selectionChange', value: SelectionState): void;
 (e: 'moleculeChange', value: MoleculeData): void;
 (e: 'measurementsChange', value: Measurement[]): void;
}>();
const moleculeData = ref<MoleculeData>({
 name: '未命名分子',
 atoms: [],
 bonds: [],
});
const atomCount = computed(() => moleculeData.value.atoms.length);
const bondCount = computed(() => moleculeData.value.bonds.length);
const formula = computed(() => {
 const count: Record<string, number> = {};
 moleculeData.value.atoms.forEach(atom => {
 count[atom.type] = (count[atom.type] || 0) + 1;
 });
 return Object.entries(count)
 .map(([type, num]) => `${type}${num > 1 ? num : ''}`)
 .join('');
});
const molecularWeight = computed(() => {
 const weights: Record<string, number> = {
 H: 1.008, C: 12.011, N: 14.007, O: 15.999, S: 32.065, Cl: 35.453
 };
 return moleculeData.value.atoms.reduce((sum, atom) => sum + weights[atom.type], 0).toFixed(3);
});
const init = () => {
 if (!containerRef.value)
 return;
 scene = new THREE.Scene();
 scene.background = new THREE.Color(0x0a0a1a);
 camera = new THREE.PerspectiveCamera(75, containerRef.value.clientWidth / containerRef.value.clientHeight, 0.1, 1000);
 camera.position.z = 10;
 renderer = new THREE.WebGLRenderer({ antialias: true });
 renderer.setSize(containerRef.value.clientWidth, containerRef.value.clientHeight);
 renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
 renderer.shadowMap.enabled = true;
 renderer.shadowMap.type = THREE.PCFSoftShadowMap;
 containerRef.value.appendChild(renderer.domElement);
 controls = new OrbitControls(camera, renderer.domElement);
 controls.enableDamping = true;
 controls.dampingFactor = 0.05;
 controls.minDistance = 2;
 controls.maxDistance = 50;
 createLighting();
 createStars();
 animate();
 setupEventListeners();
};
const createLighting = () => {
 const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
 scene.add(ambientLight);
 const pointLight1 = new THREE.PointLight(0xffffff, 1, 100);
 pointLight1.position.set(10, 10, 10);
 pointLight1.castShadow = true;
 scene.add(pointLight1);
 const pointLight2 = new THREE.PointLight(0x8888ff, 0.5, 100);
 pointLight2.position.set(-10, -10, 10);
 scene.add(pointLight2);
 const spotLight = new THREE.SpotLight(0xffffff, 0.8);
 spotLight.position.set(0, 20, 0);
 spotLight.angle = Math.PI / 6;
 spotLight.penumbra = 0.5;
 spotLight.castShadow = true;
 scene.add(spotLight);
};
const createStars = () => {
 const starsGeometry = new THREE.BufferGeometry();
 const starsMaterial = new THREE.PointsMaterial({
 color: 0xffffff,
 size: 0.1,
 transparent: true,
 opacity: 0.8,
 });
 const starsVertices = [];
 for (let i = 0; i < 5000; i++) {
 const x = (Math.random() - 0.5) * 200;
 const y = (Math.random() - 0.5) * 200;
 const z = (Math.random() - 0.5) * 200;
 starsVertices.push(x, y, z);
 }
 starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
 stars = new THREE.Points(starsGeometry, starsMaterial);
 scene.add(stars);
};
const createTextLabel = (text: string, position: THREE.Vector3, color: number = 0xffff00) => {
 const canvas = document.createElement('canvas');
 const context = canvas.getContext('2d');
 if (!context)
 return null;
 canvas.width = 256;
 canvas.height = 64;
 context.fillStyle = 'rgba(0, 0, 0, 0.7)';
 context.fillRect(0, 0, canvas.width, canvas.height);
 context.font = 'Bold 24px Arial';
 context.fillStyle = `#${color.toString(16).padStart(6, '0')}`;
 context.textAlign = 'center';
 context.textBaseline = 'middle';
 context.fillText(text, canvas.width / 2, canvas.height / 2);
 const texture = new THREE.CanvasTexture(canvas);
 texture.needsUpdate = true;
 const material = new THREE.SpriteMaterial({
 map: texture,
 transparent: true,
 depthTest: false,
 });
 const sprite = new THREE.Sprite(material);
 sprite.position.copy(position);
 sprite.scale.set(3, 0.75, 1);
 return sprite;
};
const createLine = (start: THREE.Vector3, end: THREE.Vector3, color: number = 0xffff00) => {
 const geometry = new THREE.BufferGeometry().setFromPoints([start, end]);
 const material = new THREE.LineBasicMaterial({ color, linewidth: 2 });
 return new THREE.Line(geometry, material);
};
const animate = () => {
 animationId = requestAnimationFrame(animate);
 controls.update();
 if (stars) {
 stars.rotation.y += 0.0001;
 }
 measurementLabels.forEach((group) => {
 group.children.forEach((child) => {
 if (child instanceof THREE.Sprite) {
 child.lookAt(camera.position);
 }
 });
 });
 renderer.render(scene, camera);
};
const setupEventListeners = () => {
 renderer.domElement.addEventListener('click', onMouseClick);
 renderer.domElement.addEventListener('mousemove', onMouseMove);
 renderer.domElement.addEventListener('mousedown', onMouseDown);
 renderer.domElement.addEventListener('mouseup', onMouseUp);
};
const onMouseClick = (event: MouseEvent) => {
 if (isDragging.value || isRotating.value)
 return;
 updateMousePosition(event);
 raycaster.setFromCamera(mouse, camera);
 const allMeshes: THREE.Mesh[] = [];
 atomMeshes.forEach(mesh => allMeshes.push(mesh));
 bondMeshes.forEach(group => {
 group.children.forEach(child => {
 if (child instanceof THREE.Mesh) {
 allMeshes.push(child);
 }
 });
 });
 const intersects = raycaster.intersectObjects(allMeshes);
 if (intersects.length > 0) {
 const clickedMesh = intersects[0].object as THREE.Mesh;
 const atomId = clickedMesh.userData.atomId;
 const bondId = clickedMesh.parent?.userData.bondId;
 if (atomId) {
 if (event.ctrlKey) {
 const index = selectionState.value.atoms.indexOf(atomId);
 if (index > -1) {
 selectionState.value.atoms.splice(index, 1);
 }
 else {
 selectionState.value.atoms.push(atomId);
 }
 }
 else {
 selectionState.value.atoms = [atomId];
 selectionState.value.bonds = [];
 }
 updateSelectionVisual();
 emit('selectionChange', selectionState.value);
 }
 else if (bondId) {
 if (event.ctrlKey) {
 const index = selectionState.value.bonds.indexOf(bondId);
 if (index > -1) {
 selectionState.value.bonds.splice(index, 1);
 }
 else {
 selectionState.value.bonds.push(bondId);
 }
 }
 else {
 selectionState.value.bonds = [bondId];
 selectionState.value.atoms = [];
 }
 updateSelectionVisual();
 emit('selectionChange', selectionState.value);
 }
 }
 else {
 selectionState.value.atoms = [];
 selectionState.value.bonds = [];
 updateSelectionVisual();
 emit('selectionChange', selectionState.value);
 }
};
const onMouseMove = (event: MouseEvent) => {
 if (selectionState.value.atoms.length === 0)
 return;
 if (isDragging.value && transformMode.value === 'move') {
 updateMousePosition(event);
 raycaster.setFromCamera(mouse, camera);
 const planeNormal = camera.getWorldDirection(new THREE.Vector3()).negate();
 const planePoint = new THREE.Vector3();
 const firstAtom = moleculeData.value.atoms.find(a => a.id === selectionState.value.atoms[0]);
 if (firstAtom) {
 planePoint.set(firstAtom.x, firstAtom.y, firstAtom.z);
 }
 const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(planeNormal, planePoint);
 const intersection = new THREE.Vector3();
 raycaster.ray.intersectPlane(plane, intersection);
 if (intersection) {
 const delta = intersection.clone().sub(planePoint);
 selectionState.value.atoms.forEach(atomId => {
 const atom = moleculeData.value.atoms.find(a => a.id === atomId);
 if (atom) {
 atom.x += delta.x;
 atom.y += delta.y;
 atom.z += delta.z;
 const mesh = atomMeshes.get(atomId);
 if (mesh) {
 mesh.position.add(delta);
 }
 }
 });
 updateBonds();
 emit('moleculeChange', moleculeData.value);
 }
 }
 else if (isRotating.value && transformMode.value === 'rotate') {
 const currentMousePos = new THREE.Vector2(event.clientX, event.clientY);
 const deltaX = currentMousePos.x - lastMousePos.x;
 const deltaY = currentMousePos.y - lastMousePos.y;
 lastMousePos.copy(currentMousePos);
 const center = getSelectionCenter();
 const rotationAxis = new THREE.Vector3(-deltaY * 0.01, -deltaX * 0.01, 0).normalize();
 const rotationAngle = Math.sqrt(deltaX * deltaX + deltaY * deltaY) * 0.005;
 rotateSelectionAroundPoint(center, rotationAxis, rotationAngle);
 }
};
const onMouseDown = (event: MouseEvent) => {
 if (selectionState.value.atoms.length > 0) {
 if (transformMode.value === 'move') {
 isDragging.value = true;
 }
 else if (transformMode.value === 'rotate') {
 isRotating.value = true;
 lastMousePos.set(event.clientX, event.clientY);
 }
 controls.enabled = false;
 }
};
const onMouseUp = () => {
 isDragging.value = false;
 isRotating.value = false;
 controls.enabled = true;
};
const getSelectionCenter = () => {
 const center = new THREE.Vector3();
 if (selectionState.value.atoms.length === 0)
 return center;
 selectionState.value.atoms.forEach(atomId => {
 const atom = moleculeData.value.atoms.find(a => a.id === atomId);
 if (atom) {
 center.add(new THREE.Vector3(atom.x, atom.y, atom.z));
 }
 });
 center.divideScalar(selectionState.value.atoms.length);
 return center;
};
const rotateSelectionAroundPoint = (point: THREE.Vector3, axis: THREE.Vector3, angle: number) => {
 const quaternion = new THREE.Quaternion().setFromAxisAngle(axis, angle);
 selectionState.value.atoms.forEach(atomId => {
 const atom = moleculeData.value.atoms.find(a => a.id === atomId);
 const mesh = atomMeshes.get(atomId);
 if (atom && mesh) {
 const position = new THREE.Vector3(atom.x, atom.y, atom.z);
 position.sub(point);
 position.applyQuaternion(quaternion);
 position.add(point);
 atom.x = position.x;
 atom.y = position.y;
 atom.z = position.z;
 mesh.position.copy(position);
 }
 });
 updateBonds();
 emit('moleculeChange', moleculeData.value);
};
const updateMousePosition = (event: MouseEvent) => {
 const rect = renderer.domElement.getBoundingClientRect();
 mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
 mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
};
const createAtom = (atom: {
 id: string;
 type: AtomType;
 x: number;
 y: number;
 z: number;
}) => {
 const config = ATOM_CONFIG[atom.type];
 let radius = config.radius;
 if (displayMode.value === 'space-filling') {
 radius *= 2;
 }
 const geometry = new THREE.SphereGeometry(radius, 32, 32);
 const material = new THREE.MeshPhysicalMaterial({
 color: config.color,
 metalness: 0.3,
 roughness: 0.2,
 clearcoat: 0.8,
 clearcoatRoughness: 0.2,
 wireframe: displayMode.value === 'wireframe',
 });
 const mesh = new THREE.Mesh(geometry, material);
 mesh.position.set(atom.x, atom.y, atom.z);
 mesh.castShadow = true;
 mesh.receiveShadow = true;
 mesh.userData.atomId = atom.id;
 scene.add(mesh);
 atomMeshes.set(atom.id, mesh);
};
const createBond = (bond: {
 id: string;
 atom1Id: string;
 atom2Id: string;
 type: BondType;
}) => {
 const atom1 = moleculeData.value.atoms.find(a => a.id === bond.atom1Id);
 const atom2 = moleculeData.value.atoms.find(a => a.id === bond.atom2Id);
 if (!atom1 || !atom2)
 return;
 const group = new THREE.Group();
 const start = new THREE.Vector3(atom1.x, atom1.y, atom1.z);
 const end = new THREE.Vector3(atom2.x, atom2.y, atom2.z);
 const direction = end.clone().sub(start).normalize();
 const length = start.distanceTo(end);
 const bondCount = bond.type === 'single' ? 1 : bond.type === 'double' ? 2 : 3;
 const offset = 0.15;
 for (let i = 0; i < bondCount; i++) {
 let offsetVector = new THREE.Vector3();
 if (bondCount > 1) {
 const perp1 = new THREE.Vector3().crossVectors(direction, new THREE.Vector3(0, 1, 0)).normalize();
 if (perp1.length() === 0) {
 perp1.set(1, 0, 0);
 }
 if (bondCount === 2) {
 offsetVector = perp1.multiplyScalar((i - 0.5) * offset * 2);
 }
 else {
 offsetVector = perp1.multiplyScalar((i - 1) * offset * 1.5);
 }
 }
 const cylinderStart = start.clone().add(offsetVector);
 const cylinderEnd = end.clone().add(offsetVector);
 const cylinderGeometry = new THREE.CylinderGeometry(0.08, 0.08, length, 16);
 const cylinderMaterial = new THREE.MeshPhysicalMaterial({
 color: 0x888888,
 metalness: 0.1,
 roughness: 0.1,
 transmission: 0.6,
 thickness: 0.5,
 transparent: true,
 opacity: 0.8,
 wireframe: displayMode.value === 'wireframe',
 });
 const cylinder = new THREE.Mesh(cylinderGeometry, cylinderMaterial);
 const midPoint = cylinderStart.clone().add(cylinderEnd).multiplyScalar(0.5);
 cylinder.position.copy(midPoint);
 cylinder.lookAt(cylinderEnd);
 cylinder.rotateX(Math.PI / 2);
 cylinder.castShadow = true;
 group.add(cylinder);
 }
 group.userData.bondId = bond.id;
 scene.add(group);
 bondMeshes.set(bond.id, group);
};
const updateBonds = () => {
 moleculeData.value.bonds.forEach(bond => {
 const group = bondMeshes.get(bond.id);
 if (group) {
 scene.remove(group);
 }
 });
 bondMeshes.clear();
 moleculeData.value.bonds.forEach(bond => createBond(bond));
};
const updateSelectionVisual = () => {
 atomMeshes.forEach((mesh, atomId) => {
 const material = mesh.material as THREE.MeshPhysicalMaterial;
 if (selectionState.value.atoms.includes(atomId)) {
 material.emissive = new THREE.Color(0x00ff00);
 material.emissiveIntensity = 0.3;
 }
 else {
 material.emissive = new THREE.Color(0x000000);
 material.emissiveIntensity = 0;
 }
 });
 bondMeshes.forEach((group, bondId) => {
 group.children.forEach(child => {
 const mesh = child as THREE.Mesh;
 const material = mesh.material as THREE.MeshPhysicalMaterial;
 if (selectionState.value.bonds.includes(bondId)) {
 material.emissive = new THREE.Color(0xff00ff);
 material.emissiveIntensity = 0.5;
 }
 else {
 material.emissive = new THREE.Color(0x000000);
 material.emissiveIntensity = 0;
 }
 });
 });
};
const addAtom = (type: AtomType, position?: {
 x: number;
 y: number;
 z: number;
}) => {
 const id = `${type}${Date.now()}`;
 let newPosition;
 if (position) {
 newPosition = position;
 }
 else if (selectionState.value.atoms.length > 0) {
 const selectedAtom = moleculeData.value.atoms.find(a => a.id === selectionState.value.atoms[selectionState.value.atoms.length - 1]);
 if (selectedAtom) {
 const angle = Math.random() * Math.PI * 2;
 const distance = bondThreshold.value * 0.8;
 newPosition = {
 x: selectedAtom.x + Math.cos(angle) * distance,
 y: selectedAtom.y + Math.sin(angle) * distance,
 z: selectedAtom.z + (Math.random() - 0.5) * 0.5,
 };
 }
 else {
 newPosition = {
 x: (Math.random() - 0.5) * 5,
 y: (Math.random() - 0.5) * 5,
 z: (Math.random() - 0.5) * 5,
 };
 }
 }
 else {
 newPosition = {
 x: (Math.random() - 0.5) * 5,
 y: (Math.random() - 0.5) * 5,
 z: (Math.random() - 0.5) * 5,
 };
 }
 const newAtom = {
 id,
 type,
 x: newPosition.x,
 y: newPosition.y,
 z: newPosition.z,
 };
 moleculeData.value.atoms.push(newAtom);
 createAtom(newAtom);
 checkAutoBond(newAtom);
 emit('moleculeChange', moleculeData.value);
};

const addAtomAtScreenPosition = (type: AtomType, screenX: number, screenY: number) => {
 const vector = new THREE.Vector3(screenX, screenY, 0.5);
 vector.unproject(camera);
 const dir = vector.sub(camera.position).normalize();
 const distance = -camera.position.z / dir.z;
 const pos = camera.position.clone().add(dir.multiplyScalar(distance));
 addAtom(type, { x: pos.x, y: pos.y, z: 0 });
};
const checkAutoBond = (newAtom: {
 id: string;
 type: AtomType;
 x: number;
 y: number;
 z: number;
}) => {
 const newPos = new THREE.Vector3(newAtom.x, newAtom.y, newAtom.z);
 moleculeData.value.atoms.forEach(atom => {
 if (atom.id === newAtom.id)
 return;
 const atomPos = new THREE.Vector3(atom.x, atom.y, atom.z);
 const distance = newPos.distanceTo(atomPos);
 if (distance < bondThreshold.value) {
 const bondId = `bond${Date.now()}${Math.random()}`;
 const newBond = {
 id: bondId,
 atom1Id: newAtom.id,
 atom2Id: atom.id,
 type: 'single' as BondType,
 };
 moleculeData.value.bonds.push(newBond);
 createBond(newBond);
 }
 });
};
const deleteSelected = () => {
 selectionState.value.atoms.forEach(atomId => {
 const mesh = atomMeshes.get(atomId);
 if (mesh) {
 scene.remove(mesh);
 atomMeshes.delete(atomId);
 }
 moleculeData.value.atoms = moleculeData.value.atoms.filter(a => a.id !== atomId);
 moleculeData.value.bonds = moleculeData.value.bonds.filter(b => {
 if (b.atom1Id === atomId || b.atom2Id === atomId) {
 const bondGroup = bondMeshes.get(b.id);
 if (bondGroup) {
 scene.remove(bondGroup);
 bondMeshes.delete(b.id);
 }
 return false;
 }
 return true;
 });
 });
 selectionState.value.bonds.forEach(bondId => {
 deleteBond(bondId);
 });
 selectionState.value.atoms = [];
 selectionState.value.bonds = [];
 updateSelectionVisual();
 emit('moleculeChange', moleculeData.value);
 emit('selectionChange', selectionState.value);
};
const deleteBond = (bondId: string) => {
 const bondGroup = bondMeshes.get(bondId);
 if (bondGroup) {
 scene.remove(bondGroup);
 bondMeshes.delete(bondId);
 }
 moleculeData.value.bonds = moleculeData.value.bonds.filter(b => b.id !== bondId);
};
const changeBondType = (bondId: string, newType: BondType) => {
 const bond = moleculeData.value.bonds.find(b => b.id === bondId);
 if (bond) {
 bond.type = newType;
 const group = bondMeshes.get(bondId);
 if (group) {
 scene.remove(group);
 }
 createBond(bond);
 emit('moleculeChange', moleculeData.value);
 }
};
const loadMolecule = (molecule: MoleculeData) => {
 clearScene();
 moleculeData.value = JSON.parse(JSON.stringify(molecule));
 moleculeData.value.atoms.forEach(atom => createAtom(atom));
 moleculeData.value.bonds.forEach(bond => createBond(bond));
 emit('moleculeChange', moleculeData.value);
};
const clearScene = () => {
 atomMeshes.forEach(mesh => scene.remove(mesh));
 bondMeshes.forEach(group => scene.remove(group));
 atomMeshes.clear();
 bondMeshes.clear();
 moleculeData.value = { name: '未命名分子', atoms: [], bonds: [] };
 selectionState.value = { atoms: [], bonds: [] };
};
const changeDisplayMode = (mode: DisplayMode) => {
 displayMode.value = mode;
 atomMeshes.forEach((mesh, atomId) => {
 const atom = moleculeData.value.atoms.find(a => a.id === atomId);
 if (!atom)
 return;
 const config = ATOM_CONFIG[atom.type];
 let radius = config.radius;
 if (mode === 'space-filling') {
 radius *= 2;
 }
 const newGeometry = new THREE.SphereGeometry(radius, 32, 32);
 mesh.geometry.dispose();
 mesh.geometry = newGeometry;
 const material = mesh.material as THREE.MeshPhysicalMaterial;
 material.wireframe = mode === 'wireframe';
 });
 bondMeshes.forEach(group => {
 group.children.forEach(child => {
 const mesh = child as THREE.Mesh;
 const material = mesh.material as THREE.MeshPhysicalMaterial;
 material.wireframe = mode === 'wireframe';
 });
 });
};
const measureDistance = () => {
 if (selectionState.value.atoms.length !== 2)
 return;
 const atom1 = moleculeData.value.atoms.find(a => a.id === selectionState.value.atoms[0]);
 const atom2 = moleculeData.value.atoms.find(a => a.id === selectionState.value.atoms[1]);
 if (!atom1 || !atom2)
 return;
 const pos1 = new THREE.Vector3(atom1.x, atom1.y, atom1.z);
 const pos2 = new THREE.Vector3(atom2.x, atom2.y, atom2.z);
 const distance = pos1.distanceTo(pos2);
 const measurementId = `dist_${Date.now()}`;
 measurements.value.push({
 id: measurementId,
 type: 'distance',
 atoms: [atom1.id, atom2.id],
 value: distance,
 });
 const labelGroup = new THREE.Group();
 const line = createLine(pos1, pos2, 0xffff00);
 labelGroup.add(line);
 const midPoint = pos1.clone().add(pos2).multiplyScalar(0.5);
 const labelText = `${distance.toFixed(3)} Å`;
 const label = createTextLabel(labelText, midPoint, 0xffff00);
 if (label) {
 labelGroup.add(label);
 }
 scene.add(labelGroup);
 measurementLabels.set(measurementId, labelGroup);
 emit('measurementsChange', measurements.value);
};
const measureAngle = () => {
 if (selectionState.value.atoms.length !== 3)
 return;
 const atoms = selectionState.value.atoms.map(id => moleculeData.value.atoms.find(a => a.id === id)).filter(Boolean) as Array<{
 id: string;
 type: AtomType;
 x: number;
 y: number;
 z: number;
 }>;
 if (atoms.length !== 3)
 return;
 const pos1 = new THREE.Vector3(atoms[0].x, atoms[0].y, atoms[0].z);
 const pos2 = new THREE.Vector3(atoms[1].x, atoms[1].y, atoms[1].z);
 const pos3 = new THREE.Vector3(atoms[2].x, atoms[2].y, atoms[2].z);
 const v1 = pos1.clone().sub(pos2).normalize();
 const v2 = pos3.clone().sub(pos2).normalize();
 const angle = Math.acos(v1.dot(v2)) * (180 / Math.PI);
 const measurementId = `angle_${Date.now()}`;
 measurements.value.push({
 id: measurementId,
 type: 'angle',
 atoms: atoms.map(a => a.id),
 value: angle,
 });
 const labelGroup = new THREE.Group();
 const line1 = createLine(pos2, pos1, 0x00ffff);
 const line2 = createLine(pos2, pos3, 0x00ffff);
 labelGroup.add(line1, line2);
 const midDir = v1.clone().add(v2).normalize();
 const labelPos = midDir.multiplyScalar(1.5).add(pos2);
 const labelText = `${angle.toFixed(2)}°`;
 const label = createTextLabel(labelText, labelPos, 0x00ffff);
 if (label) {
 labelGroup.add(label);
 }
 scene.add(labelGroup);
 measurementLabels.set(measurementId, labelGroup);
 emit('measurementsChange', measurements.value);
};
const clearMeasurements = () => {
 measurements.value = [];
 measurementLabels.forEach((group) => {
 scene.remove(group);
 });
 measurementLabels.clear();
 emit('measurementsChange', []);
};
const exportToJSON = () => {
 const dataStr = JSON.stringify(moleculeData.value, null, 2);
 const dataBlob = new Blob([dataStr], { type: 'application/json' });
 const url = URL.createObjectURL(dataBlob);
 const link = document.createElement('a');
 link.href = url;
 link.download = `${moleculeData.value.name || 'molecule'}.json`;
 link.click();
 URL.revokeObjectURL(url);
};
const importFromJSON = (file: File) => {
 const reader = new FileReader();
 reader.onload = (e) => {
 try {
 const molecule = JSON.parse(e.target?.result as string);
 loadMolecule(molecule);
 }
 catch (error) {
 console.error('导入失败:', error);
 }
 };
 reader.readAsText(file);
};
const exportToPNG = () => {
 renderer.render(scene, camera);
 const dataURL = renderer.domElement.toDataURL('image/png');
 const link = document.createElement('a');
 link.href = dataURL;
 link.download = `${moleculeData.value.name || 'molecule'}.png`;
 link.click();
};
const handleResize = () => {
 if (!containerRef.value || !camera || !renderer)
 return;
 const width = containerRef.value.clientWidth;
 const height = containerRef.value.clientHeight;
 camera.aspect = width / height;
 camera.updateProjectionMatrix();
 renderer.setSize(width, height);
};
defineExpose({
 addAtom,
 addAtomAtScreenPosition,
 deleteSelected,
 deleteBond,
 loadMolecule,
 clearScene,
 changeDisplayMode,
 changeBondType,
 measureDistance,
 measureAngle,
 clearMeasurements,
 exportToJSON,
 importFromJSON,
 exportToPNG,
 selectedAtomType,
 bondThreshold,
 moleculeData,
 atomCount,
 bondCount,
 formula,
 molecularWeight,
 measurements,
 $el: containerRef,
 transformMode,
});
onMounted(() => {
 init();
 window.addEventListener('resize', handleResize);
});
onUnmounted(() => {
 window.removeEventListener('resize', handleResize);
 cancelAnimationFrame(animationId);
 if (renderer) {
 renderer.dispose();
 }
});
</script>

<template>
 <div ref="containerRef" class="three-container"></div>
</template>

<style scoped>
.three-container {
 width: 100%;
 height: 100%;
}
</style>

