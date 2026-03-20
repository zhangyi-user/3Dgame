<script setup lang="ts">
import { ref, computed } from 'vue'
import MoleculeScene from './components/MoleculeScene.vue'
import AtomPanel from './components/AtomPanel.vue'
import MoleculePanel from './components/MoleculePanel.vue'
import InfoPanel from './components/InfoPanel.vue'
import ToolBar from './components/ToolBar.vue'
import BondEditModal from './components/BondEditModal.vue'
import { EditorController } from './core/EditorController'
import type { AtomType, DisplayMode, MoleculeData, Bond, BondType, Atom } from './types'

const sceneRef = ref<InstanceType<typeof MoleculeScene> | null>(null)
const atomPanelRef = ref<InstanceType<typeof AtomPanel> | null>(null)
const moleculePanelRef = ref<InstanceType<typeof MoleculePanel> | null>(null)
let controller: EditorController | null = null

const selectedAtomType = ref<AtomType | null>(null)
const selectedAtomIds = ref<string[]>([])
const displayMode = ref<DisplayMode>('ball-stick')
const placementMode = ref<'smart' | 'free'>('smart')
const moleculeInfo = ref({
  formula: '',
  molecularWeight: 0,
  atomCount: 0,
  bondCount: 0
})
const bonds = ref<Bond[]>([])

const bondEditVisible = ref(false)
const editingBond = ref<Bond | null>(null)

const selectedAtoms = computed<Atom[]>(() => {
  if (!controller) return []
  return selectedAtomIds.value
    .map(id => controller!.getAtom(id))
    .filter((a): a is Atom => a !== undefined && a !== null)
})

const onSceneReady = (ctrl: EditorController) => {
  controller = ctrl
}

const onSelectionChange = (ids: string[]) => {
  selectedAtomIds.value = ids
}

const onMoleculeChange = () => {
  updateMoleculeInfo()
}

const updateMoleculeInfo = () => {
  if (!controller) return
  moleculeInfo.value = controller.getMoleculeInfo()
  bonds.value = controller.getAllBonds()
}

const onAtomSelect = (type: AtomType) => {
  selectedAtomType.value = type
}

const onPlacementModeChange = (mode: 'smart' | 'free') => {
  placementMode.value = mode
}

const onLoadMolecule = (molecule: MoleculeData) => {
  if (!controller) return
  controller.loadMolecule(molecule)
  updateMoleculeInfo()
}

const onSaveMolecule = () => {
  if (!controller || !moleculePanelRef.value) return
  const data = controller.exportMolecule()
  moleculePanelRef.value.addCustomMolecule(data)
}

const onDisplayModeChange = (mode: DisplayMode) => {
  displayMode.value = mode
  if (controller) {
    controller.setDisplayMode(mode)
  }
}

const onRotate = (axis: 'x' | 'y' | 'z', angle: number) => {
  if (controller) {
    const radians = (angle * Math.PI) / 180
    controller.rotateSelectedAtoms(axis, radians)
    updateMoleculeInfo()
  }
}

const onMeasureDistance = () => {
  if (!controller || selectedAtomIds.value.length < 2) return
  controller.showDistanceMeasurement(
    selectedAtomIds.value[0],
    selectedAtomIds.value[1]
  )
}

const onMeasureAngle = () => {
  if (!controller || selectedAtomIds.value.length < 3) return
  controller.showAngleMeasurement(
    selectedAtomIds.value[0],
    selectedAtomIds.value[1],
    selectedAtomIds.value[2]
  )
}

const onClearMeasurements = () => {
  if (controller) {
    controller.clearMeasurements()
  }
}

const onDeleteSelected = () => {
  if (controller) {
    controller.deleteSelectedAtoms()
    selectedAtomIds.value = []
    updateMoleculeInfo()
  }
}

const onClearAll = () => {
  if (controller) {
    controller.clearMolecule()
    selectedAtomIds.value = []
    updateMoleculeInfo()
  }
}

const onExportJSON = () => {
  if (!controller) return
  const data = controller.exportMolecule()
  const json = JSON.stringify(data, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'molecule.json'
  a.click()
  URL.revokeObjectURL(url)
}

const onImportJSON = (content: string) => {
  if (!controller) return
  try {
    const data = JSON.parse(content) as MoleculeData
    controller.loadMolecule(data)
    updateMoleculeInfo()
  } catch (e) {
    console.error('Failed to import molecule:', e)
  }
}

const onExportPNG = () => {
  if (!controller) return
  const dataUrl = controller.captureScreenshot()
  const a = document.createElement('a')
  a.href = dataUrl
  a.download = 'molecule.png'
  a.click()
}

const onEditBond = (bondId: string) => {
  if (!controller) return
  const bond = controller.getBond(bondId)
  if (bond) {
    editingBond.value = bond
    bondEditVisible.value = true
  }
}

const onBondEditConfirm = (type: BondType) => {
  if (!controller || !editingBond.value) return
  controller.updateBondType(editingBond.value.id, type)
  updateMoleculeInfo()
  bondEditVisible.value = false
  editingBond.value = null
}

const onDeleteBond = () => {
  if (!controller || !editingBond.value) return
  controller.deleteBond(editingBond.value.id)
  updateMoleculeInfo()
  bondEditVisible.value = false
  editingBond.value = null
}
</script>

<template>
  <div class="app">
    <header class="header">
      <h1>分子结构3D可视化编辑器</h1>
      <span class="subtitle">基于 Three.js + Vue3</span>
    </header>
    
    <main class="main-content">
      <aside class="left-panel">
        <AtomPanel 
          ref="atomPanelRef"
          @select="onAtomSelect"
          @dragStart="onAtomSelect"
          @placementModeChange="onPlacementModeChange"
        />
        <MoleculePanel 
          ref="moleculePanelRef"
          :can-save="moleculeInfo.atomCount > 0"
          @load="onLoadMolecule"
          @save="onSaveMolecule"
        />
      </aside>
      
      <div class="scene-wrapper">
        <MoleculeScene 
          ref="sceneRef"
          :selected-atom-type="selectedAtomType"
          :placement-mode="placementMode"
          @ready="onSceneReady"
          @selectionChange="onSelectionChange"
          @moleculeChange="onMoleculeChange"
        />
      </div>
      
      <aside class="right-panel">
        <ToolBar
          :current-mode="displayMode"
          :selected-count="selectedAtomIds.length"
          @changeMode="onDisplayModeChange"
          @rotate="onRotate"
          @measureDistance="onMeasureDistance"
          @measureAngle="onMeasureAngle"
          @clearMeasurements="onClearMeasurements"
          @deleteSelected="onDeleteSelected"
          @clearAll="onClearAll"
          @exportJSON="onExportJSON"
          @importJSON="onImportJSON"
          @exportPNG="onExportPNG"
        />
        <InfoPanel
          :info="moleculeInfo"
          :selected-atoms="selectedAtoms"
          :bonds="bonds"
          @editBond="onEditBond"
        />
      </aside>
    </main>
    
    <BondEditModal
      :visible="bondEditVisible"
      :bond-info="editingBond"
      @close="bondEditVisible = false"
      @confirm="onBondEditConfirm"
      @delete="onDeleteBond"
    />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body, #app {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>

<style scoped>
.app {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #0a0a15 0%, #1a1a2e 50%, #0f0f1a 100%);
  color: #fff;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 24px;
  background: rgba(20, 20, 35, 0.9);
  border-bottom: 1px solid rgba(136, 204, 255, 0.2);
  backdrop-filter: blur(10px);
}

.header h1 {
  font-size: 20px;
  font-weight: 600;
  background: linear-gradient(135deg, #88ccff, #66aadd);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  font-size: 12px;
  color: #666;
}

.main-content {
  flex: 1;
  display: flex;
  padding: 16px;
  gap: 16px;
  overflow: hidden;
}

.left-panel {
  width: 220px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex-shrink: 0;
}

.scene-wrapper {
  flex: 1;
  min-width: 0;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.right-panel {
  width: 260px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex-shrink: 0;
}
</style>
