import * as THREE from 'three'
import type { AtomData, BondData, AtomType, MoleculeData, DisplayMode } from '../types/molecule'
import { BOND_CONFIG, PRESET_MOLECULES } from '../types/molecule'
import { generateId, calculateMolecularFormula, autoDetectBonds, calculateDistance, calculateBondAngle } from '../utils/moleculeUtils'
import type { SceneManager } from './SceneManager'
import { MoleculeRenderer } from './MoleculeRenderer'

export type EditMode = 'select' | 'move' | 'rotate' | 'add' | 'measureDistance' | 'measureAngle'

export interface Measurement {
  id: string
  type: 'distance' | 'angle'
  atomIds: string[]
  value: number
  label?: THREE.Sprite
}

export class MoleculeEditor {
  private sceneManager: SceneManager
  private renderer: MoleculeRenderer
  private atoms: Map<string, AtomData> = new Map()
  private bonds: Map<string, BondData> = new Map()
  private selectedAtoms: Set<string> = new Set()
  private editMode: EditMode = 'select'
  private isDragging = false
  private isRotating = false
  private dragPlane: THREE.Plane
  private dragOffset = new THREE.Vector3()
  private draggedAtomId: string | null = null
  private mouse = new THREE.Vector2()
  private raycaster = new THREE.Raycaster()
  private onUpdateCallback: (() => void) | null = null
  private displayMode: DisplayMode = 'ballAndStick'
  private measurements: Map<string, Measurement> = new Map()
  private rotationCenter = new THREE.Vector3()
  private lastMousePosition = new THREE.Vector2()
  private dragAtomType: AtomType | null = null
  private selectedAtomsForMeasure: string[] = []
  private onMeasurementCallback: ((measurement: Measurement) => void) | null = null

  constructor(sceneManager: SceneManager) {
    this.sceneManager = sceneManager
    this.renderer = new MoleculeRenderer(sceneManager)
    this.dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
    
    this.setupEventListeners()
  }

  setUpdateCallback(callback: () => void): void {
    this.onUpdateCallback = callback
  }

  private notifyUpdate(): void {
    if (this.onUpdateCallback) {
      this.onUpdateCallback()
    }
  }

  private setupEventListeners(): void {
    const canvas = this.sceneManager.renderer.domElement
    
    canvas.addEventListener('mousedown', this.onMouseDown.bind(this))
    canvas.addEventListener('mousemove', this.onMouseMove.bind(this))
    canvas.addEventListener('mouseup', this.onMouseUp.bind(this))
    canvas.addEventListener('click', this.onClick.bind(this))
    canvas.addEventListener('dragover', this.onDragOver.bind(this))
    canvas.addEventListener('drop', this.onDrop.bind(this))
    
    canvas.addEventListener('keydown', this.onKeyDown.bind(this))
    canvas.setAttribute('tabindex', '0')
  }

  private updateMousePosition(event: MouseEvent): void {
    const rect = this.sceneManager.renderer.domElement.getBoundingClientRect()
    this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
  }

  private onMouseDown(event: MouseEvent): void {
    this.updateMousePosition(event)
    this.lastMousePosition.copy(this.mouse)
    
    if (this.editMode === 'rotate' && this.selectedAtoms.size > 0) {
      this.isRotating = true
      this.calculateRotationCenter()
      return
    }
    
    if (this.editMode === 'move' || this.editMode === 'select') {
      const atomMesh = this.renderer.raycastAtom(this.mouse.x, this.mouse.y)
      if (atomMesh) {
        this.isDragging = true
        this.draggedAtomId = atomMesh.userData.atomId
        
        const atom = this.atoms.get(this.draggedAtomId)
        if (atom) {
          const atomPos = new THREE.Vector3(atom.position.x, atom.position.y, atom.position.z)
          const cameraDir = new THREE.Vector3()
          this.sceneManager.camera.getWorldDirection(cameraDir)
          this.dragPlane.normal.copy(cameraDir).negate()
          this.dragPlane.constant = -atomPos.dot(this.dragPlane.normal)
          
          this.raycaster.setFromCamera(this.mouse, this.sceneManager.camera)
          const intersectPoint = new THREE.Vector3()
          this.raycaster.ray.intersectPlane(this.dragPlane, intersectPoint)
          this.dragOffset.subVectors(atomPos, intersectPoint)
        }
        
        if (event.ctrlKey) {
          this.toggleSelection(this.draggedAtomId)
        } else if (!this.selectedAtoms.has(this.draggedAtomId)) {
          this.selectAtom(this.draggedAtomId)
        }
      }
    }
  }

  private onMouseMove(event: MouseEvent): void {
    this.updateMousePosition(event)
    
    if (this.isRotating && this.editMode === 'rotate') {
      const deltaX = this.mouse.x - this.lastMousePosition.x
      const deltaY = this.mouse.y - this.lastMousePosition.y
      this.rotateSelectedAtoms(deltaX, deltaY)
      this.lastMousePosition.copy(this.mouse)
      return
    }
    
    if (this.isDragging && this.draggedAtomId && (this.editMode === 'move' || this.editMode === 'select')) {
      this.raycaster.setFromCamera(this.mouse, this.sceneManager.camera)
      const intersectPoint = new THREE.Vector3()
      
      if (this.raycaster.ray.intersectPlane(this.dragPlane, intersectPoint)) {
        const newPos = intersectPoint.add(this.dragOffset)
        this.moveAtom(this.draggedAtomId, { x: newPos.x, y: newPos.y, z: newPos.z })
      }
    }
  }

  private onMouseUp(): void {
    this.isDragging = false
    this.isRotating = false
    this.draggedAtomId = null
  }

  private onClick(event: MouseEvent): void {
    if (this.isDragging || this.isRotating) return
    
    this.updateMousePosition(event)
    
    if (this.editMode === 'add') {
      this.raycaster.setFromCamera(this.mouse, this.sceneManager.camera)
      const intersectPoint = new THREE.Vector3()
      const targetZ = 0
      const distance = (targetZ - this.sceneManager.camera.position.z) / this.raycaster.ray.direction.z
      intersectPoint.copy(this.raycaster.ray.origin).add(this.raycaster.ray.direction.multiplyScalar(distance))
      
      this.addAtomAtPosition('C', { x: intersectPoint.x, y: intersectPoint.y, z: intersectPoint.z })
    } else if (this.editMode === 'select' && !event.ctrlKey) {
      const atomMesh = this.renderer.raycastAtom(this.mouse.x, this.mouse.y)
      if (atomMesh) {
        this.selectAtom(atomMesh.userData.atomId)
      } else {
        this.clearSelection()
      }
    } else if (this.editMode === 'measureDistance') {
      const atomMesh = this.renderer.raycastAtom(this.mouse.x, this.mouse.y)
      if (atomMesh) {
        this.handleMeasureDistance(atomMesh.userData.atomId)
      }
    } else if (this.editMode === 'measureAngle') {
      const atomMesh = this.renderer.raycastAtom(this.mouse.x, this.mouse.y)
      if (atomMesh) {
        this.handleMeasureAngle(atomMesh.userData.atomId)
      }
    }
  }

  private handleMeasureDistance(atomId: string): void {
    this.selectedAtomsForMeasure.push(atomId)
    
    if (this.selectedAtomsForMeasure.length === 2) {
      const [id1, id2] = this.selectedAtomsForMeasure
      const measurement = this.measureDistance(id1, id2)
      if (measurement && this.onMeasurementCallback) {
        this.onMeasurementCallback(measurement)
      }
      this.selectedAtomsForMeasure = []
    }
  }

  private handleMeasureAngle(atomId: string): void {
    this.selectedAtomsForMeasure.push(atomId)
    
    if (this.selectedAtomsForMeasure.length === 3) {
      const [centerId, id1, id2] = this.selectedAtomsForMeasure
      const measurement = this.measureAngle(centerId, id1, id2)
      if (measurement && this.onMeasurementCallback) {
        this.onMeasurementCallback(measurement)
      }
      this.selectedAtomsForMeasure = []
    }
  }

  setMeasurementCallback(callback: (measurement: Measurement) => void): void {
    this.onMeasurementCallback = callback
  }

  private onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Delete' || event.key === 'Backspace') {
      this.deleteSelectedAtoms()
    }
  }

  private onDragOver(event: DragEvent): void {
    event.preventDefault()
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = 'copy'
    }
  }

  private onDrop(event: DragEvent): void {
    event.preventDefault()
    const atomType = event.dataTransfer?.getData('atomType') as AtomType
    if (atomType && this.dragAtomType) {
      const rect = this.sceneManager.renderer.domElement.getBoundingClientRect()
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const y = -((event.clientY - rect.top) / rect.height) * 2 + 1
      
      this.raycaster.setFromCamera(new THREE.Vector2(x, y), this.sceneManager.camera)
      const intersectPoint = new THREE.Vector3()
      const targetZ = 0
      const distance = (targetZ - this.sceneManager.camera.position.z) / this.raycaster.ray.direction.z
      intersectPoint.copy(this.raycaster.ray.origin).add(this.raycaster.ray.direction.multiplyScalar(distance))
      
      this.addAtomAtPositionWithBonding(atomType, { x: intersectPoint.x, y: intersectPoint.y, z: intersectPoint.z })
      this.dragAtomType = null
    }
  }

  setDragAtomType(type: AtomType | null): void {
    this.dragAtomType = type
  }

  private calculateRotationCenter(): void {
    if (this.selectedAtoms.size === 0) return
    
    this.rotationCenter.set(0, 0, 0)
    this.selectedAtoms.forEach(id => {
      const atom = this.atoms.get(id)
      if (atom) {
        this.rotationCenter.add(new THREE.Vector3(atom.position.x, atom.position.y, atom.position.z))
      }
    })
    this.rotationCenter.divideScalar(this.selectedAtoms.size)
  }

  private rotateSelectedAtoms(deltaX: number, deltaY: number): void {
    if (this.selectedAtoms.size === 0) return
    
    const rotationSpeed = 3
    const axisY = new THREE.Vector3(0, 1, 0)
    const axisX = new THREE.Vector3(1, 0, 0)
    const quaternionY = new THREE.Quaternion().setFromAxisAngle(axisY, deltaX * rotationSpeed)
    const quaternionX = new THREE.Quaternion().setFromAxisAngle(axisX, -deltaY * rotationSpeed)
    
    this.selectedAtoms.forEach(id => {
      const atom = this.atoms.get(id)
      if (atom) {
        const pos = new THREE.Vector3(atom.position.x, atom.position.y, atom.position.z)
        pos.sub(this.rotationCenter)
        pos.applyQuaternion(quaternionY)
        pos.applyQuaternion(quaternionX)
        pos.add(this.rotationCenter)
        
        this.moveAtom(id, { x: pos.x, y: pos.y, z: pos.z })
      }
    })
  }

  addAtom(type: AtomType, position?: { x: number; y: number; z: number }): AtomData {
    const id = generateId()
    const atom: AtomData = {
      id,
      type,
      position: position || { x: 0, y: 0, z: 0 }
    }
    
    this.atoms.set(id, atom)
    this.renderer.createAtom(atom)
    
    this.notifyUpdate()
    return atom
  }

  addAtomAtPosition(type: AtomType, position: { x: number; y: number; z: number }): AtomData {
    return this.addAtom(type, position)
  }

  addAtomAtPositionWithBonding(type: AtomType, position: { x: number; y: number; z: number }): AtomData {
    const newAtom = this.addAtom(type, position)
    
    let nearestAtomId: string | null = null
    let minDistance = Infinity
    
    this.atoms.forEach(atom => {
      if (atom.id !== newAtom.id) {
        const dist = calculateDistance(atom, newAtom)
        if (dist < minDistance && dist < 3.0) {
          minDistance = dist
          nearestAtomId = atom.id
        }
      }
    })
    
    if (nearestAtomId !== null) {
      this.createBond(nearestAtomId, newAtom.id, 1)
    }
    
    return newAtom
  }

  moveAtom(atomId: string, newPosition: { x: number; y: number; z: number }): void {
    const atom = this.atoms.get(atomId)
    if (atom) {
      atom.position = newPosition
      this.renderer.updateAtomPosition(atomId, newPosition)
      
      this.bonds.forEach(bond => {
        if (bond.atomId1 === atomId || bond.atomId2 === atomId) {
          const atom1 = this.atoms.get(bond.atomId1)
          const atom2 = this.atoms.get(bond.atomId2)
          if (atom1 && atom2) {
            this.renderer.updateBond(bond, atom1, atom2)
          }
        }
      })
      
      this.updateMeasurements()
      this.notifyUpdate()
    }
  }

  deleteAtom(atomId: string): void {
    const bondsToDelete: string[] = []
    this.bonds.forEach((bond, id) => {
      if (bond.atomId1 === atomId || bond.atomId2 === atomId) {
        bondsToDelete.push(id)
      }
    })
    
    bondsToDelete.forEach(id => this.deleteBond(id))
    
    this.atoms.delete(atomId)
    this.renderer.removeAtom(atomId)
    this.selectedAtoms.delete(atomId)
    this.updateSelectionHighlight()
    
    this.notifyUpdate()
  }

  deleteSelectedAtoms(): void {
    const atomsToDelete = Array.from(this.selectedAtoms)
    atomsToDelete.forEach(id => this.deleteAtom(id))
    this.clearSelection()
  }

  createBond(atomId1: string, atomId2: string, type: 1 | 2 | 3 = 1): BondData | null {
    if (atomId1 === atomId2) return null
    
    const existingBond = Array.from(this.bonds.values()).find(
      b => (b.atomId1 === atomId1 && b.atomId2 === atomId2) ||
           (b.atomId1 === atomId2 && b.atomId2 === atomId1)
    )
    
    if (existingBond) {
      existingBond.type = type
      const atom1 = this.atoms.get(atomId1)
      const atom2 = this.atoms.get(atomId2)
      if (atom1 && atom2) {
        this.renderer.updateBond(existingBond, atom1, atom2)
      }
      this.notifyUpdate()
      return existingBond
    }
    
    const atom1 = this.atoms.get(atomId1)
    const atom2 = this.atoms.get(atomId2)
    if (!atom1 || !atom2) return null
    
    const bondId = generateId()
    const bond: BondData = {
      id: bondId,
      atomId1,
      atomId2,
      type
    }
    
    this.bonds.set(bondId, bond)
    this.renderer.createBond(bond, atom1, atom2)
    this.notifyUpdate()
    
    return bond
  }

  deleteBond(bondId: string): void {
    this.bonds.delete(bondId)
    this.renderer.removeBond(bondId)
    this.notifyUpdate()
  }

  updateBondType(bondId: string, type: 1 | 2 | 3): void {
    const bond = this.bonds.get(bondId)
    if (bond) {
      bond.type = type
      const atom1 = this.atoms.get(bond.atomId1)
      const atom2 = this.atoms.get(bond.atomId2)
      if (atom1 && atom2) {
        this.renderer.updateBond(bond, atom1, atom2)
      }
      this.notifyUpdate()
    }
  }

  selectAtom(atomId: string): void {
    this.selectedAtoms.clear()
    this.selectedAtoms.add(atomId)
    this.updateSelectionHighlight()
  }

  toggleSelection(atomId: string): void {
    if (this.selectedAtoms.has(atomId)) {
      this.selectedAtoms.delete(atomId)
    } else {
      this.selectedAtoms.add(atomId)
    }
    this.updateSelectionHighlight()
  }

  clearSelection(): void {
    this.selectedAtoms.clear()
    this.renderer.highlightAtom(null)
    this.renderer.clearMultiSelectionHighlight()
  }

  private updateSelectionHighlight(): void {
    if (this.selectedAtoms.size === 1) {
      this.renderer.highlightAtom(Array.from(this.selectedAtoms)[0])
      this.renderer.clearMultiSelectionHighlight()
    } else if (this.selectedAtoms.size > 1) {
      this.renderer.highlightAtom(null)
      this.renderer.highlightMultipleAtoms(Array.from(this.selectedAtoms))
    } else {
      this.renderer.highlightAtom(null)
      this.renderer.clearMultiSelectionHighlight()
    }
  }

  setEditMode(mode: EditMode): void {
    this.editMode = mode
  }

  getEditMode(): EditMode {
    return this.editMode
  }

  setDisplayMode(mode: DisplayMode): void {
    this.displayMode = mode
    this.renderer.setDisplayMode(mode)
    this.renderer.updateAtomVisuals()
    
    this.bonds.forEach(bond => {
      const atom1 = this.atoms.get(bond.atomId1)
      const atom2 = this.atoms.get(bond.atomId2)
      if (atom1 && atom2) {
        this.renderer.updateBond(bond, atom1, atom2)
      }
    })
  }

  getDisplayMode(): DisplayMode {
    return this.displayMode
  }

  loadMolecule(molecule: MoleculeData): void {
    this.clear()
    
    molecule.atoms.forEach(atom => {
      this.atoms.set(atom.id, atom)
      this.renderer.createAtom(atom)
    })
    
    molecule.bonds.forEach(bond => {
      const atom1 = this.atoms.get(bond.atomId1)
      const atom2 = this.atoms.get(bond.atomId2)
      if (atom1 && atom2) {
        this.bonds.set(bond.id, bond)
        this.renderer.createBond(bond, atom1, atom2)
      }
    })
    
    this.notifyUpdate()
  }

  clear(): void {
    this.atoms.clear()
    this.bonds.clear()
    this.selectedAtoms.clear()
    this.clearMeasurements()
    this.renderer.clear()
    this.renderer.highlightAtom(null)
    this.renderer.clearMultiSelectionHighlight()
    this.notifyUpdate()
  }

  getMoleculeData(): MoleculeData {
    return {
      name: calculateMolecularFormula(Array.from(this.atoms.values())),
      atoms: Array.from(this.atoms.values()),
      bonds: Array.from(this.bonds.values())
    }
  }

  getAtoms(): AtomData[] {
    return Array.from(this.atoms.values())
  }

  getBonds(): BondData[] {
    return Array.from(this.bonds.values())
  }

  getSelectedAtoms(): string[] {
    return Array.from(this.selectedAtoms)
  }

  getAtomById(id: string): AtomData | undefined {
    return this.atoms.get(id)
  }

  autoDetectBonds(threshold: number = BOND_CONFIG.distanceThreshold): void {
    const atoms = Array.from(this.atoms.values())
    const newBonds = autoDetectBonds(atoms, threshold)
    
    newBonds.forEach(bond => {
      if (!Array.from(this.bonds.values()).some(
        b => (b.atomId1 === bond.atomId1 && b.atomId2 === bond.atomId2) ||
             (b.atomId1 === bond.atomId2 && b.atomId2 === bond.atomId1)
      )) {
        const atom1 = this.atoms.get(bond.atomId1)
        const atom2 = this.atoms.get(bond.atomId2)
        if (atom1 && atom2) {
          this.bonds.set(bond.id, bond)
          this.renderer.createBond(bond, atom1, atom2)
        }
      }
    })
    
    this.notifyUpdate()
  }

  measureDistance(atomId1: string, atomId2: string): Measurement | null {
    const atom1 = this.atoms.get(atomId1)
    const atom2 = this.atoms.get(atomId2)
    if (!atom1 || !atom2) return null
    
    const distance = calculateDistance(atom1, atom2)
    const id = generateId()
    
    const midPoint = new THREE.Vector3(
      (atom1.position.x + atom2.position.x) / 2,
      (atom1.position.y + atom2.position.y) / 2,
      (atom1.position.z + atom2.position.z) / 2
    )
    
    const label = this.createMeasurementLabel(`${distance.toFixed(2)} Å`, midPoint)
    
    const measurement: Measurement = {
      id,
      type: 'distance',
      atomIds: [atomId1, atomId2],
      value: distance,
      label
    }
    
    this.measurements.set(id, measurement)
    return measurement
  }

  measureAngle(centerAtomId: string, atomId1: string, atomId2: string): Measurement | null {
    const centerAtom = this.atoms.get(centerAtomId)
    const atom1 = this.atoms.get(atomId1)
    const atom2 = this.atoms.get(atomId2)
    if (!centerAtom || !atom1 || !atom2) return null
    
    const angle = calculateBondAngle(centerAtom, atom1, atom2)
    const id = generateId()
    
    const label = this.createMeasurementLabel(`${angle.toFixed(1)}°`, new THREE.Vector3(
      centerAtom.position.x,
      centerAtom.position.y + 0.5,
      centerAtom.position.z
    ))
    
    const measurement: Measurement = {
      id,
      type: 'angle',
      atomIds: [centerAtomId, atomId1, atomId2],
      value: angle,
      label
    }
    
    this.measurements.set(id, measurement)
    return measurement
  }

  private createMeasurementLabel(text: string, position: THREE.Vector3): THREE.Sprite {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')!
    canvas.width = 128
    canvas.height = 64
    
    context.fillStyle = 'rgba(0, 0, 0, 0.7)'
    context.fillRect(0, 0, canvas.width, canvas.height)
    
    context.strokeStyle = '#ffff00'
    context.lineWidth = 2
    context.strokeRect(2, 2, canvas.width - 4, canvas.height - 4)
    
    context.font = 'bold 24px Arial'
    context.fillStyle = '#ffff00'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText(text, canvas.width / 2, canvas.height / 2)
    
    const texture = new THREE.CanvasTexture(canvas)
    const material = new THREE.SpriteMaterial({ map: texture })
    const sprite = new THREE.Sprite(material)
    sprite.position.copy(position)
    sprite.scale.set(1.5, 0.75, 1)
    
    this.sceneManager.scene.add(sprite)
    return sprite
  }

  private updateMeasurements(): void {
    this.measurements.forEach(measurement => {
      if (measurement.type === 'distance' && measurement.atomIds.length === 2) {
        const atom1 = this.atoms.get(measurement.atomIds[0])
        const atom2 = this.atoms.get(measurement.atomIds[1])
        if (atom1 && atom2) {
          const distance = calculateDistance(atom1, atom2)
          measurement.value = distance
          
          const midPoint = new THREE.Vector3(
            (atom1.position.x + atom2.position.x) / 2,
            (atom1.position.y + atom2.position.y) / 2,
            (atom1.position.z + atom2.position.z) / 2
          )
          if (measurement.label) {
            measurement.label.position.copy(midPoint)
          }
        }
      }
    })
  }

  clearMeasurements(): void {
    this.measurements.forEach(measurement => {
      if (measurement.label) {
        this.sceneManager.scene.remove(measurement.label)
      }
    })
    this.measurements.clear()
  }

  deleteMeasurement(id: string): void {
    const measurement = this.measurements.get(id)
    if (measurement) {
      if (measurement.label) {
        this.sceneManager.scene.remove(measurement.label)
      }
      this.measurements.delete(id)
    }
  }

  getMeasurements(): Measurement[] {
    return Array.from(this.measurements.values())
  }

  exportToPNG(): string {
    return this.sceneManager.exportToPNG()
  }

  getPresetMolecules(): MoleculeData[] {
    return PRESET_MOLECULES
  }
}
