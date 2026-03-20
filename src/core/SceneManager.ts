import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

export class SceneManager {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  renderer: THREE.WebGLRenderer
  controls: OrbitControls
  container: HTMLElement
  private animationId: number = 0
  private starField: THREE.Points | null = null

  constructor(container: HTMLElement) {
    this.container = container
    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color(0x0a0a1a)
    
    const width = container.clientWidth
    const height = container.clientHeight
    
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
    this.camera.position.set(0, 0, 20)
    
    this.renderer = new THREE.WebGLRenderer({ 
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true
    })
    this.renderer.setSize(width, height)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    container.appendChild(this.renderer.domElement)
    
    this.controls = new OrbitControls(this.camera, this.renderer.domElement)
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.05
    this.controls.minDistance = 2
    this.controls.maxDistance = 100
    
    this.setupLighting()
    this.createStarField()
    this.startRenderLoop()
  }

  private setupLighting(): void {
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6)
    this.scene.add(ambientLight)
    
    const pointLight1 = new THREE.PointLight(0xffffff, 1, 100)
    pointLight1.position.set(10, 10, 10)
    pointLight1.castShadow = true
    this.scene.add(pointLight1)
    
    const pointLight2 = new THREE.PointLight(0xffffff, 0.8, 100)
    pointLight2.position.set(-10, -10, -10)
    this.scene.add(pointLight2)
    
    const spotLight = new THREE.SpotLight(0xffffff, 0.8)
    spotLight.position.set(0, 20, 0)
    spotLight.angle = Math.PI / 6
    spotLight.penumbra = 0.3
    spotLight.castShadow = true
    this.scene.add(spotLight)
    
    const rimLight = new THREE.DirectionalLight(0x4455ff, 0.5)
    rimLight.position.set(-5, 5, -10)
    this.scene.add(rimLight)
  }

  private createStarField(): void {
    const starCount = 2000
    const positions = new Float32Array(starCount * 3)
    const colors = new Float32Array(starCount * 3)
    
    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 200
      positions[i3 + 1] = (Math.random() - 0.5) * 200
      positions[i3 + 2] = (Math.random() - 0.5) * 200
      
      const color = new THREE.Color()
      color.setHSL(Math.random() * 0.2 + 0.5, 0.5, Math.random() * 0.5 + 0.5)
      colors[i3] = color.r
      colors[i3 + 1] = color.g
      colors[i3 + 2] = color.b
    }
    
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    
    const material = new THREE.PointsMaterial({
      size: 0.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true
    })
    
    this.starField = new THREE.Points(geometry, material)
    this.scene.add(this.starField)
  }

  private startRenderLoop(): void {
    const animate = () => {
      this.animationId = requestAnimationFrame(animate)
      
      if (this.starField) {
        this.starField.rotation.y += 0.0002
        this.starField.rotation.x += 0.0001
      }
      
      this.controls.update()
      this.renderer.render(this.scene, this.camera)
    }
    animate()
  }

  handleResize(): void {
    const width = this.container.clientWidth
    const height = this.container.clientHeight
    
    this.camera.aspect = width / height
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(width, height)
  }

  exportToPNG(): string {
    this.renderer.render(this.scene, this.camera)
    return this.renderer.domElement.toDataURL('image/png')
  }

  dispose(): void {
    cancelAnimationFrame(this.animationId)
    this.controls.dispose()
    this.renderer.dispose()
    
    if (this.starField) {
      this.starField.geometry.dispose()
      ;(this.starField.material as THREE.Material).dispose()
    }
    
    this.container.removeChild(this.renderer.domElement)
  }
}
