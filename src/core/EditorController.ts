import * as THREE from 'three'
import { SceneManager } from './SceneManager'
import { AtomRenderer } from './AtomRenderer'
import { BondRenderer } from './BondRenderer'
import { MoleculeEditor } from './MoleculeEditor'
import { MeasurementTool } from './MeasurementTool'
import type { AtomType, BondType, DisplayMode, MoleculeData, Atom, Bond } from '../types'
import { ATOM_CONFIGS, ATOM_SCALE } from '../config/atoms'

export class EditorController {
  private sceneManager: SceneManager
  private atomRenderer: AtomRenderer
  private bondRenderer: BondRenderer
  private editor: MoleculeEditor
  private measurementTool: MeasurementTool
  private raycaster: THREE.Raycaster
  private mouse: THREE.Vector2
  private isDragging: boolean = false
  private dragPlane: THREE.Plane
  private dragOffset: THREE.Vector3
  private onSelectionChange?: (selectedIds: string[]) => void
  private onMoleculeChange?: () => void

  constructor(container: HTMLElement) {
    this.sceneManager = new SceneManager(container)
    this.atomRenderer = new AtomRenderer(this.sceneManager.scene)
    this.bondRenderer = new BondRenderer(this.sceneManager.scene)
    this.editor = new MoleculeEditor(this.atomRenderer, this.bondRenderer)
    this.measurementTool = new MeasurementTool(this.sceneManager.scene)
    
    this.raycaster = new THREE.Raycaster()
    this.mouse = new THREE.Vector2()
    this.dragPlane = new THREE.Plane()
    this.dragOffset = new THREE.Vector3()
    
    this.setupEventListeners()
    this.sceneManager.startRenderLoop()
  }

  private setupEventListeners(): void {
    const canvas = this.sceneManager.getDomElement()
    
    canvas.addEventListener('mousedown', this.onMouseDown.bind(this))
    canvas.addEventListener('mousemove', this.onMouseMove.bind(this))
    canvas.addEventListener('mouseup', this.onMouseUp.bind(this))
    canvas.addEventListener('dblclick', this.onDoubleClick.bind(this))
    canvas.addEventListener('contextmenu', this.onContextMenu.bind(this))
  }

  private updateMouse(event: MouseEvent): void {
    const canvas = this.sceneManager.getDomElement()
    const rect = canvas.getBoundingClientRect()
    this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
  }

  private onMouseDown(event: MouseEvent): void {
    if (event.button !== 0) return
    
    this.updateMouse(event)
    this.raycaster.setFromCamera(this.mouse, this.sceneManager.camera)
    
    const atomsGroup = this.atomRenderer.getAtomsGroup()
    const intersects = this.raycaster.intersectObjects(atomsGroup.children)
    
    if (intersects.length > 0) {
      const mesh = intersects[0].object as THREE.Mesh
      const atomType = mesh.userData.atomType as AtomType | undefined
      
      if (atomType) {
        const atomId = this.findAtomIdByMesh(mesh)
        if (atomId) {
          if (event.ctrlKey) {
            this.editor.toggleAtomSelection(atomId)
          } else {
            if (!this.editor.getSelectedAtomIds().includes(atomId)) {
              this.editor.selectAtom(atomId)
            }
          }
          
          this.isDragging = true
          this.sceneManager.controls.enabled = false
          
          const selectedAtoms = this.editor.getSelectedAtoms()
          if (selectedAtoms.length > 0) {
            const center = this.calculateCenter(selectedAtoms)
            const cameraDirection = new THREE.Vector3()
            this.sceneManager.camera.getWorldDirection(cameraDirection)
            this.dragPlane.setFromNormalAndCoplanarPoint(cameraDirection.negate(), center)
            
            const intersection = new THREE.Vector3()
            this.raycaster.ray.intersectPlane(this.dragPlane, intersection)
            this.dragOffset.copy(intersection).sub(center)
          }
          
          this.notifySelectionChange()
        }
      }
    } else {
      this.editor.clearSelection()
      this.notifySelectionChange()
    }
  }

  private onMouseMove(event: MouseEvent): void {
    if (!this.isDragging) return
    
    this.updateMouse(event)
    this.raycaster.setFromCamera(this.mouse, this.sceneManager.camera)
    
    const intersection = new THREE.Vector3()
    if (this.raycaster.ray.intersectPlane(this.dragPlane, intersection)) {
      const selectedAtoms = this.editor.getSelectedAtoms()
      const center = this.calculateCenter(selectedAtoms)
      const delta = intersection.clone().sub(this.dragOffset).sub(center)
      
      selectedAtoms.forEach(atom => {
        const newPos = {
          x: atom.position.x + delta.x,
          y: atom.position.y + delta.y,
          z: atom.position.z + delta.z
        }
        this.editor.updateAtomPosition(atom.id, newPos)
      })
      
      this.notifyMoleculeChange()
    }
  }

  private onMouseUp(): void {
    this.isDragging = false
    this.sceneManager.controls.enabled = true
  }

  private onDoubleClick(event: MouseEvent): void {
    this.updateMouse(event)
    this.raycaster.setFromCamera(this.mouse, this.sceneManager.camera)
    
    const atomsGroup = this.atomRenderer.getAtomsGroup()
    const intersects = this.raycaster.intersectObjects(atomsGroup.children)
    
    if (intersects.length > 0) {
      const mesh = intersects[0].object as THREE.Mesh
      const atomId = this.findAtomIdByMesh(mesh)
      if (atomId) {
        const atom = this.editor.getAtom(atomId)
        if (atom) {
          const selectedAtoms = this.editor.getSelectedAtoms()
          if (selectedAtoms.length === 1) {
            this.measurementTool.showDistanceLabel(selectedAtoms[0], atom)
          }
        }
      }
    }
  }

  private onContextMenu(event: MouseEvent): void {
    event.preventDefault()
  }

  private findAtomIdByMesh(mesh: THREE.Mesh): string | null {
    for (const atom of this.editor.getAllAtoms()) {
      if (atom.mesh === mesh) {
        return atom.id
      }
    }
    return null
  }

  private calculateCenter(atoms: Atom[]): THREE.Vector3 {
    const center = new THREE.Vector3()
    atoms.forEach(atom => {
      center.add(new THREE.Vector3(atom.position.x, atom.position.y, atom.position.z))
    })
    return center.divideScalar(atoms.length)
  }

  private notifySelectionChange(): void {
    if (this.onSelectionChange) {
      this.onSelectionChange(this.editor.getSelectedAtomIds())
    }
  }

  private notifyMoleculeChange(): void {
    if (this.onMoleculeChange) {
      this.onMoleculeChange()
    }
  }

  setOnSelectionChange(callback: (selectedIds: string[]) => void): void {
    this.onSelectionChange = callback
  }

  setOnMoleculeChange(callback: () => void): void {
    this.onMoleculeChange = callback
  }

  addAtom(type: AtomType, position: { x: number; y: number; z: number }): void {
    this.editor.addAtom(type, position)
    this.notifyMoleculeChange()
  }

  addAtomNearExisting(type: AtomType, targetPosition: { x: number; y: number; z: number }): { x: number; y: number; z: number } {
    const atoms = this.editor.getAllAtoms()
    
    if (atoms.length === 0) {
      this.editor.addAtom(type, targetPosition)
      this.notifyMoleculeChange()
      return targetPosition
    }
    
    let nearestAtom: Atom | null = null
    let minDistance = Infinity
    
    const targetPos = new THREE.Vector3(targetPosition.x, targetPosition.y, targetPosition.z)
    
    for (const atom of atoms) {
      const atomPos = new THREE.Vector3(atom.position.x, atom.position.y, atom.position.z)
      const distance = targetPos.distanceTo(atomPos)
      if (distance < minDistance) {
        minDistance = distance
        nearestAtom = atom
      }
    }
    
    if (nearestAtom) {
      const nearestPos = new THREE.Vector3(
        nearestAtom.position.x,
        nearestAtom.position.y,
        nearestAtom.position.z
      )
      
      const direction = targetPos.clone().sub(nearestPos).normalize()
      if (direction.length() === 0) {
        direction.set(1, 0, 0)
      }
      
      const newAtomConfig = ATOM_CONFIGS[type]
      const nearestAtomConfig = ATOM_CONFIGS[nearestAtom.type]
      const bondLength = (newAtomConfig.vanDerWaalsRadius + nearestAtomConfig.vanDerWaalsRadius) * ATOM_SCALE * 1.5
      
      const newPosition = nearestPos.clone().add(direction.multiplyScalar(bondLength))
      
      const finalPosition = {
        x: newPosition.x,
        y: newPosition.y,
        z: newPosition.z
      }
      
      this.editor.addAtom(type, finalPosition)
      this.notifyMoleculeChange()
      return finalPosition
    }
    
    this.editor.addAtom(type, targetPosition)
    this.notifyMoleculeChange()
    return targetPosition
  }

  rotateSelectedAtoms(axis: 'x' | 'y' | 'z', angle: number): void {
    const selectedAtoms = this.editor.getSelectedAtoms()
    if (selectedAtoms.length < 2) return
    
    const center = this.calculateCenter(selectedAtoms)
    
    const rotationAxis = new THREE.Vector3(
      axis === 'x' ? 1 : 0,
      axis === 'y' ? 1 : 0,
      axis === 'z' ? 1 : 0
    )
    
    const quaternion = new THREE.Quaternion()
    quaternion.setFromAxisAngle(rotationAxis, angle)
    
    selectedAtoms.forEach(atom => {
      const pos = new THREE.Vector3(atom.position.x, atom.position.y, atom.position.z)
      pos.sub(center)
      pos.applyQuaternion(quaternion)
      pos.add(center)
      
      this.editor.updateAtomPosition(atom.id, {
        x: pos.x,
        y: pos.y,
        z: pos.z
      })
    })
    
    this.notifyMoleculeChange()
  }

  addBond(atom1Id: string, atom2Id: string, type: BondType): void {
    this.editor.addBond(atom1Id, atom2Id, type)
    this.notifyMoleculeChange()
  }

  deleteSelectedAtoms(): void {
    this.editor.deleteSelectedAtoms()
    this.notifySelectionChange()
    this.notifyMoleculeChange()
  }

  updateBondType(bondId: string, type: BondType): void {
    this.editor.updateBondType(bondId, type)
    this.notifyMoleculeChange()
  }

  deleteBond(bondId: string): void {
    this.editor.removeBond(bondId)
    this.notifyMoleculeChange()
  }

  loadMolecule(data: MoleculeData): void {
    this.editor.loadMolecule(data)
    this.notifyMoleculeChange()
  }

  exportMolecule(): MoleculeData {
    return this.editor.exportMolecule()
  }

  getMoleculeInfo() {
    return this.editor.getMoleculeInfo()
  }

  getSelectedAtomIds(): string[] {
    return this.editor.getSelectedAtomIds()
  }

  getAllAtoms() {
    return this.editor.getAllAtoms()
  }

  getAllBonds() {
    return this.editor.getAllBonds()
  }

  getAtom(atomId: string): Atom | undefined {
    return this.editor.getAtom(atomId)
  }

  getBond(bondId: string): Bond | undefined {
    return this.editor.getBond(bondId)
  }

  measureDistance(atom1Id: string, atom2Id: string): number | null {
    const atom1 = this.editor.getAtom(atom1Id)
    const atom2 = this.editor.getAtom(atom2Id)
    if (!atom1 || !atom2) return null
    return this.measurementTool.measureDistance(atom1, atom2)
  }

  measureAngle(atom1Id: string, vertexId: string, atom2Id: string): number | null {
    const atom1 = this.editor.getAtom(atom1Id)
    const vertex = this.editor.getAtom(vertexId)
    const atom2 = this.editor.getAtom(atom2Id)
    if (!atom1 || !vertex || !atom2) return null
    return this.measurementTool.measureAngle(atom1, vertex, atom2)
  }

  showDistanceMeasurement(atom1Id: string, atom2Id: string): void {
    const atom1 = this.editor.getAtom(atom1Id)
    const atom2 = this.editor.getAtom(atom2Id)
    if (atom1 && atom2) {
      this.measurementTool.showDistanceLabel(atom1, atom2)
    }
  }

  showAngleMeasurement(atom1Id: string, vertexId: string, atom2Id: string): void {
    const atom1 = this.editor.getAtom(atom1Id)
    const vertex = this.editor.getAtom(vertexId)
    const atom2 = this.editor.getAtom(atom2Id)
    if (atom1 && vertex && atom2) {
      this.measurementTool.showAngleLabel(atom1, vertex, atom2)
    }
  }

  clearMeasurements(): void {
    this.measurementTool.clearMeasurements()
  }

  setDisplayMode(mode: DisplayMode): void {
    this.atomRenderer.setDisplayMode(mode)
  }

  captureScreenshot(): string {
    return this.sceneManager.captureScreenshot()
  }

  clearMolecule(): void {
    this.editor.clear()
    this.measurementTool.clear()
    this.notifyMoleculeChange()
  }

  handleResize(): void {
    this.sceneManager.handleResize()
  }

  dispose(): void {
    this.editor.clear()
    this.measurementTool.clear()
    this.sceneManager.dispose()
  }
}
