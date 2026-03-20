<template>
  <div 
    ref="containerRef" 
    class="scene-container"
    @drop="onDrop"
    @dragover.prevent
    @click="onSceneClick"
  >
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'
import { EditorController } from '../core/EditorController'
import type { AtomType } from '../types'

const props = defineProps<{
  selectedAtomType: AtomType | null
  placementMode: 'smart' | 'free'
}>()

const emit = defineEmits<{
  (e: 'ready', controller: EditorController): void
  (e: 'selectionChange', selectedIds: string[]): void
  (e: 'moleculeChange'): void
}>()

const containerRef = ref<HTMLDivElement | null>(null)
let controller: EditorController | null = null
let raycaster: THREE.Raycaster | null = null

onMounted(() => {
  if (!containerRef.value) return
  
  controller = new EditorController(containerRef.value)
  raycaster = new THREE.Raycaster()
  
  controller.setOnSelectionChange((selectedIds) => {
    emit('selectionChange', selectedIds)
  })
  
  controller.setOnMoleculeChange(() => {
    emit('moleculeChange')
  })
  
  emit('ready', controller)
  
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  if (controller) {
    controller.dispose()
  }
})

const handleResize = () => {
  if (controller) {
    controller.handleResize()
  }
}

const onDrop = (event: DragEvent) => {
  event.preventDefault()
  const atomType = event.dataTransfer?.getData('atomType') as AtomType
  const dragPlacementMode = event.dataTransfer?.getData('placementMode') as 'smart' | 'free' | null
  if (atomType && containerRef.value && controller) {
    const rect = containerRef.value.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    const y = -((event.clientY - rect.top) / rect.height) * 2 + 1
    
    const position = screenToWorld(x, y)
    if (position) {
      const mode = dragPlacementMode || props.placementMode
      if (mode === 'smart') {
        controller.addAtomNearExisting(atomType, {
          x: position.x,
          y: position.y,
          z: position.z
        })
      } else {
        controller.addAtom(atomType, {
          x: position.x,
          y: position.y,
          z: position.z
        })
      }
      emit('moleculeChange')
    }
  }
}

const onSceneClick = (event: MouseEvent) => {
  if (props.selectedAtomType && containerRef.value && controller) {
    const rect = containerRef.value.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    const y = -((event.clientY - rect.top) / rect.height) * 2 + 1
    
    const position = screenToWorld(x, y)
    if (position) {
      if (props.placementMode === 'smart') {
        controller.addAtomNearExisting(props.selectedAtomType, {
          x: position.x,
          y: position.y,
          z: position.z
        })
      } else {
        controller.addAtom(props.selectedAtomType, {
          x: position.x,
          y: position.y,
          z: position.z
        })
      }
      emit('moleculeChange')
    }
  }
}

const screenToWorld = (screenX: number, screenY: number): { x: number; y: number; z: number } | null => {
  if (!controller || !raycaster) return null
  
  const sceneManager = (controller as any).sceneManager
  const camera = sceneManager.camera as THREE.PerspectiveCamera
  
  const mouse = new THREE.Vector2(screenX, screenY)
  raycaster.setFromCamera(mouse, camera)
  
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)
  const intersection = new THREE.Vector3()
  raycaster.ray.intersectPlane(plane, intersection)
  
  if (intersection) {
    return { x: intersection.x, y: intersection.y, z: intersection.z }
  }
  
  const distance = 5
  const position = new THREE.Vector3(screenX, screenY, 0.5)
  position.unproject(camera)
  position.sub(camera.position).normalize()
  const pos = camera.position.clone().add(position.multiplyScalar(distance))
  
  return { x: pos.x, y: pos.y, z: pos.z }
}

defineExpose({
  getController: () => controller
})
</script>

<style scoped>
.scene-container {
  width: 100%;
  height: 100%;
  background: radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a15 100%);
  border-radius: 8px;
  overflow: hidden;
}
</style>
