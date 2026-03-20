<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { SceneManager } from '../core/SceneManager'
import { MoleculeEditor } from '../core/MoleculeEditor'
import type { AtomType, DisplayMode, MoleculeData } from '../types/molecule'
import { calculateMolecularFormula, calculateMolecularWeight } from '../utils/moleculeUtils'

const containerRef = ref<HTMLDivElement | null>(null)
let sceneManager: SceneManager | null = null
let editor: MoleculeEditor | null = null

const emit = defineEmits<{
  update: [data: { formula: string; weight: number; atomCount: number; bondCount: number }]
  measurementAdded: [measurement: { id: string; type: 'distance' | 'angle'; value: number; atomIds: string[] }]
}>()

const updateStats = () => {
  if (editor) {
    const atoms = editor.getAtoms()
    const bonds = editor.getBonds()
    emit('update', {
      formula: calculateMolecularFormula(atoms),
      weight: calculateMolecularWeight(atoms),
      atomCount: atoms.length,
      bondCount: bonds.length
    })
  }
}

onMounted(() => {
  if (containerRef.value) {
    sceneManager = new SceneManager(containerRef.value)
    editor = new MoleculeEditor(sceneManager)
    editor.setUpdateCallback(updateStats)
    editor.setMeasurementCallback((measurement) => {
      emit('measurementAdded', measurement)
    })
    
    window.addEventListener('resize', handleResize)
  }
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  if (sceneManager) {
    sceneManager.dispose()
  }
})

const handleResize = () => {
  if (sceneManager) {
    sceneManager.handleResize()
  }
}

const addAtom = (type: AtomType) => {
  if (editor) {
    editor.addAtom(type)
  }
}

const setEditMode = (mode: 'select' | 'move' | 'rotate' | 'add' | 'measureDistance' | 'measureAngle') => {
  if (editor) {
    editor.setEditMode(mode)
  }
}

const setDisplayMode = (mode: DisplayMode) => {
  if (editor) {
    editor.setDisplayMode(mode)
  }
}

const clear = () => {
  if (editor) {
    editor.clear()
  }
}

const deleteSelected = () => {
  if (editor) {
    editor.deleteSelectedAtoms()
  }
}

const loadMolecule = (molecule: MoleculeData) => {
  if (editor) {
    editor.loadMolecule(molecule)
  }
}

const autoDetectBonds = () => {
  if (editor) {
    editor.autoDetectBonds()
  }
}

const exportToPNG = (): string => {
  return editor?.exportToPNG() || ''
}

const getMoleculeData = () => {
  return editor?.getMoleculeData()
}

const loadFromData = (data: MoleculeData) => {
  if (editor) {
    editor.loadMolecule(data)
  }
}

const getPresetMolecules = () => {
  return editor?.getPresetMolecules() || []
}

const setDragAtomType = (type: AtomType | null) => {
  if (editor) {
    editor.setDragAtomType(type)
  }
}

const measureDistance = (atomId1: string, atomId2: string) => {
  return editor?.measureDistance(atomId1, atomId2)
}

const measureAngle = (centerAtomId: string, atomId1: string, atomId2: string) => {
  return editor?.measureAngle(centerAtomId, atomId1, atomId2)
}

const clearMeasurements = () => {
  editor?.clearMeasurements()
}

const getSelectedAtoms = () => {
  return editor?.getSelectedAtoms() || []
}

defineExpose({
  addAtom,
  setEditMode,
  setDisplayMode,
  clear,
  deleteSelected,
  loadMolecule,
  autoDetectBonds,
  exportToPNG,
  getMoleculeData,
  loadFromData,
  getPresetMolecules,
  setDragAtomType,
  measureDistance,
  measureAngle,
  clearMeasurements,
  getSelectedAtoms
})
</script>

<template>
  <div ref="containerRef" class="molecule-viewer"></div>
</template>

<style scoped>
.molecule-viewer {
  width: 100%;
  height: 100%;
  border-radius: 8px;
  overflow: hidden;
}
</style>
