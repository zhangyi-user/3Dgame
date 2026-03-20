<script setup lang="ts">
import { ref } from 'vue'
import MoleculeViewer from './components/MoleculeViewer.vue'
import ControlPanel from './components/ControlPanel.vue'
import type { MoleculeData, AtomType } from './types/molecule'
import { exportToJSON } from './utils/moleculeUtils'

const viewerRef = ref<InstanceType<typeof MoleculeViewer> | null>(null)

const stats = ref({
  formula: '空',
  weight: 0,
  atomCount: 0,
  bondCount: 0
})

const customPresets = ref<MoleculeData[]>([])

const handleUpdate = (data: { formula: string; weight: number; atomCount: number; bondCount: number }) => {
  stats.value = data
}

const handleAddAtom = (type: AtomType) => {
  viewerRef.value?.addAtom(type)
}

const handleSetEditMode = (mode: 'select' | 'move' | 'rotate' | 'add' | 'measureDistance' | 'measureAngle') => {
  viewerRef.value?.setEditMode(mode)
}

const handleSetDisplayMode = (mode: 'ballAndStick' | 'spaceFilling' | 'wireframe') => {
  viewerRef.value?.setDisplayMode(mode)
}

const handleClear = () => {
  viewerRef.value?.clear()
}

const handleDeleteSelected = () => {
  viewerRef.value?.deleteSelected()
}

const handleLoadPreset = (molecule: MoleculeData) => {
  viewerRef.value?.loadMolecule(molecule)
}

const handleAutoDetectBonds = () => {
  viewerRef.value?.autoDetectBonds()
}

const handleExportJSON = () => {
  const data = viewerRef.value?.getMoleculeData()
  if (data) {
    const json = exportToJSON(data)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `molecule_${data.name.replace(/\s/g, '_')}.json`
    a.click()
    URL.revokeObjectURL(url)
  }
}

const handleImportJSON = (data: MoleculeData) => {
  viewerRef.value?.loadFromData(data)
}

const handleExportPNG = () => {
  const dataUrl = viewerRef.value?.exportToPNG()
  if (dataUrl) {
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = `molecule_${Date.now()}.png`
    a.click()
  }
}

const handleSaveCustomPreset = (name: string) => {
  const data = viewerRef.value?.getMoleculeData()
  if (data) {
    const preset: MoleculeData = {
      name: name,
      atoms: data.atoms,
      bonds: data.bonds
    }
    customPresets.value.push(preset)
  }
}

const handleDeleteCustomPreset = (index: number) => {
  customPresets.value.splice(index, 1)
}

const handleDragAtomStart = (type: AtomType) => {
  viewerRef.value?.setDragAtomType(type)
}

const handleDragAtomEnd = () => {
  viewerRef.value?.setDragAtomType(null)
}

const controlPanelRef = ref<InstanceType<typeof ControlPanel> | null>(null)

const handleMeasurementAdded = (measurement: { id: string; type: 'distance' | 'angle'; value: number; atomIds: string[] }) => {
  controlPanelRef.value?.addMeasurement(measurement)
}

const handleClearMeasurements = () => {
  viewerRef.value?.clearMeasurements()
}
</script>

<template>
  <div class="app">
    <div class="main-content">
      <div class="viewer-container">
        <MoleculeViewer 
          ref="viewerRef" 
          @update="handleUpdate"
          @measurement-added="handleMeasurementAdded"
        />
      </div>
    </div>
    <ControlPanel
      ref="controlPanelRef"
      :formula="stats.formula"
      :weight="stats.weight"
      :atomCount="stats.atomCount"
      :bondCount="stats.bondCount"
      :customPresets="customPresets"
      @add-atom="handleAddAtom"
      @set-edit-mode="handleSetEditMode"
      @set-display-mode="handleSetDisplayMode"
      @clear="handleClear"
      @delete-selected="handleDeleteSelected"
      @load-preset="handleLoadPreset"
      @auto-detect-bonds="handleAutoDetectBonds"
      @export-j-s-o-n="handleExportJSON"
      @import-j-s-o-n="handleImportJSON"
      @export-p-n-g="handleExportPNG"
      @save-custom-preset="handleSaveCustomPreset"
      @delete-custom-preset="handleDeleteCustomPreset"
      @drag-atom-start="handleDragAtomStart"
      @drag-atom-end="handleDragAtomEnd"
      @clear-measurements="handleClearMeasurements"
    />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  background: #0a0a1a;
  color: #fff;
  overflow: hidden;
}

.app {
  display: flex;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.viewer-container {
  flex: 1;
  padding: 16px;
  display: flex;
}

.viewer-container > * {
  flex: 1;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
}
</style>
