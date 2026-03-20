import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

export class SceneManager {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  renderer: THREE.WebGLRenderer
  controls: OrbitControls
  private container: HTMLElement
  private animationId: number = 0
  private stars: THREE.Points | null = null
  private callback: (() => void) | null = null

  constructor(container: HTMLElement) {
    this.container = container
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      2000
    )
    this.renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      preserveDrawingBuffer: true,
      alpha: true
    })
    this.controls = new OrbitControls(this.camera, this.renderer.domElement)
    
    this.init()
  }

  private init(): void {
    this.setupRenderer()
    this.setupCamera()
    this.setupControls()
    this.setupLights()
    this.createStarfield()
  }

  private setupRenderer(): void {
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.2
    this.container.appendChild(this.renderer.domElement)
  }

  private setupCamera(): void {
    this.camera.position.set(10, 8, 10)
    this.camera.lookAt(0, 0, 0)
  }

  private setupControls(): void {
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.05
    this.controls.rotateSpeed = 0.8
    this.controls.zoomSpeed = 1.2
    this.controls.panSpeed = 0.8
    this.controls.minDistance = 3
    this.controls.maxDistance = 100
  }

  private setupLights(): void {
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
    this.scene.add(ambientLight)

    const pointLight1 = new THREE.PointLight(0xffffff, 1, 100)
    pointLight1.position.set(10, 15, 10)
    pointLight1.castShadow = true
    pointLight1.shadow.mapSize.width = 2048
    pointLight1.shadow.mapSize.height = 2048
    this.scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0x8888ff, 0.5, 100)
    pointLight2.position.set(-10, 10, -10)
    this.scene.add(pointLight2)

    const spotLight = new THREE.SpotLight(0xffffff, 0.8, 100, Math.PI / 4, 0.5)
    spotLight.position.set(0, 20, 0)
    spotLight.castShadow = true
    spotLight.shadow.mapSize.width = 2048
    spotLight.shadow.mapSize.height = 2048
    this.scene.add(spotLight)

    const hemisphereLight = new THREE.HemisphereLight(0x8888ff, 0x444422, 0.3)
    this.scene.add(hemisphereLight)
  }

  private createStarfield(): void {
    const starsGeometry = new THREE.BufferGeometry()
    const starCount = 3000
    const positions = new Float32Array(starCount * 3)
    const colors = new Float32Array(starCount * 3)
    const sizes = new Float32Array(starCount)

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3
      const radius = 200 + Math.random() * 800
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i3 + 2] = radius * Math.cos(phi)

      const colorChoice = Math.random()
      if (colorChoice < 0.3) {
        colors[i3] = 1
        colors[i3 + 1] = 1
        colors[i3 + 2] = 1
      } else if (colorChoice < 0.5) {
        colors[i3] = 0.8
        colors[i3 + 1] = 0.9
        colors[i3 + 2] = 1
      } else if (colorChoice < 0.7) {
        colors[i3] = 1
        colors[i3 + 1] = 0.95
        colors[i3 + 2] = 0.8
      } else {
        colors[i3] = 1
        colors[i3 + 1] = 0.8
        colors[i3 + 2] = 0.7
      }

      sizes[i] = Math.random() * 2 + 0.5
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    starsGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    starsGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

    const starsMaterial = new THREE.PointsMaterial({
      size: 1.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true
    })

    this.stars = new THREE.Points(starsGeometry, starsMaterial)
    this.scene.add(this.stars)
  }

  setCallback(callback: () => void): void {
    this.callback = callback
  }

  startRenderLoop(): void {
    const animate = () => {
      this.animationId = requestAnimationFrame(animate)
      
      if (this.stars) {
        this.stars.rotation.y += 0.0001
        this.stars.rotation.x += 0.00005
      }

      this.controls.update()
      
      if (this.callback) {
        this.callback()
      }
      
      this.renderer.render(this.scene, this.camera)
    }
    animate()
  }

  stopRenderLoop(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId)
    }
  }

  handleResize(): void {
    const width = this.container.clientWidth
    const height = this.container.clientHeight

    this.camera.aspect = width / height
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(width, height)
  }

  getDomElement(): HTMLCanvasElement {
    return this.renderer.domElement
  }

  captureScreenshot(): string {
    this.renderer.render(this.scene, this.camera)
    return this.renderer.domElement.toDataURL('image/png')
  }

  dispose(): void {
    this.stopRenderLoop()
    this.controls.dispose()
    this.renderer.dispose()
    
    if (this.stars) {
      this.stars.geometry.dispose()
      ;(this.stars.material as THREE.Material).dispose()
    }
  }
}
