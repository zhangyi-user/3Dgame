import * as THREE from 'three'
import type { Atom } from '../types'

export class MeasurementTool {
  private scene: THREE.Scene
  private labels: THREE.Group
  private lines: THREE.Group

  constructor(scene: THREE.Scene) {
    this.scene = scene
    this.labels = new THREE.Group()
    this.labels.name = 'measurementLabels'
    this.lines = new THREE.Group()
    this.lines.name = 'measurementLines'
    this.scene.add(this.labels)
    this.scene.add(this.lines)
  }

  measureDistance(atom1: Atom, atom2: Atom): number {
    const pos1 = new THREE.Vector3(atom1.position.x, atom1.position.y, atom1.position.z)
    const pos2 = new THREE.Vector3(atom2.position.x, atom2.position.y, atom2.position.z)
    return pos1.distanceTo(pos2)
  }

  measureAngle(atom1: Atom, vertex: Atom, atom2: Atom): number {
    const pos1 = new THREE.Vector3(atom1.position.x, atom1.position.y, atom1.position.z)
    const posV = new THREE.Vector3(vertex.position.x, vertex.position.y, vertex.position.z)
    const pos2 = new THREE.Vector3(atom2.position.x, atom2.position.y, atom2.position.z)
    
    const v1 = pos1.clone().sub(posV).normalize()
    const v2 = pos2.clone().sub(posV).normalize()
    
    const angle = Math.acos(Math.max(-1, Math.min(1, v1.dot(v2))))
    return angle * (180 / Math.PI)
  }

  showDistanceLabel(atom1: Atom, atom2: Atom): THREE.Sprite {
    const distance = this.measureDistance(atom1, atom2)
    
    const pos1 = new THREE.Vector3(atom1.position.x, atom1.position.y, atom1.position.z)
    const pos2 = new THREE.Vector3(atom2.position.x, atom2.position.y, atom2.position.z)
    const midPoint = pos1.clone().add(pos2).multiplyScalar(0.5)
    
    const sprite = this.createTextSprite(`${distance.toFixed(2)} Å`, 0x00ff00)
    sprite.position.copy(midPoint)
    sprite.userData = { type: 'distanceLabel', atom1Id: atom1.id, atom2Id: atom2.id }
    
    const lineGeometry = new THREE.BufferGeometry().setFromPoints([pos1, pos2])
    const lineMaterial = new THREE.LineBasicMaterial({ 
      color: 0x00ff00, 
      transparent: true, 
      opacity: 0.5 
    })
    const line = new THREE.Line(lineGeometry, lineMaterial)
    line.userData = { type: 'distanceLine', atom1Id: atom1.id, atom2Id: atom2.id }
    
    this.labels.add(sprite)
    this.lines.add(line)
    
    return sprite
  }

  showAngleLabel(atom1: Atom, vertex: Atom, atom2: Atom): THREE.Sprite {
    const angle = this.measureAngle(atom1, vertex, atom2)
    
    const pos1 = new THREE.Vector3(atom1.position.x, atom1.position.y, atom1.position.z)
    const posV = new THREE.Vector3(vertex.position.x, vertex.position.y, vertex.position.z)
    const pos2 = new THREE.Vector3(atom2.position.x, atom2.position.y, atom2.position.z)
    
    const midPoint = posV.clone()
    
    const sprite = this.createTextSprite(`${angle.toFixed(1)}°`, 0xff6600)
    sprite.position.copy(midPoint)
    sprite.position.y += 0.5
    sprite.userData = { type: 'angleLabel', atomIds: [atom1.id, vertex.id, atom2.id] }
    
    const lineGeometry = new THREE.BufferGeometry().setFromPoints([pos1, posV, pos2])
    const lineMaterial = new THREE.LineBasicMaterial({ 
      color: 0xff6600, 
      transparent: true, 
      opacity: 0.5 
    })
    const line = new THREE.Line(lineGeometry, lineMaterial)
    line.userData = { type: 'angleLine', atomIds: [atom1.id, vertex.id, atom2.id] }
    
    this.labels.add(sprite)
    this.lines.add(line)
    
    return sprite
  }

  private createTextSprite(text: string, color: number): THREE.Sprite {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')!
    canvas.width = 256
    canvas.height = 64
    
    context.fillStyle = 'rgba(0, 0, 0, 0.7)'
    context.fillRect(0, 0, canvas.width, canvas.height)
    
    context.font = 'bold 32px Arial'
    context.fillStyle = `#${color.toString(16).padStart(6, '0')}`
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillText(text, canvas.width / 2, canvas.height / 2)
    
    const texture = new THREE.CanvasTexture(canvas)
    texture.needsUpdate = true
    
    const material = new THREE.SpriteMaterial({ 
      map: texture,
      transparent: true
    })
    
    const sprite = new THREE.Sprite(material)
    sprite.scale.set(2, 0.5, 1)
    
    return sprite
  }

  clearMeasurements(): void {
    while (this.labels.children.length > 0) {
      const child = this.labels.children[0]
      this.labels.remove(child)
      if (child instanceof THREE.Sprite) {
        child.material.map?.dispose()
        child.material.dispose()
      }
    }
    
    while (this.lines.children.length > 0) {
      const child = this.lines.children[0]
      this.lines.remove(child)
      if (child instanceof THREE.Line) {
        child.geometry.dispose()
        ;(child.material as THREE.Material).dispose()
      }
    }
  }

  clear(): void {
    this.clearMeasurements()
  }
}
