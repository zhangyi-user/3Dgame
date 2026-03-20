<script setup lang="ts">
import { ref } from 'vue'
import type { AtomType, DisplayMode, MoleculeData } from '../types/molecule'
import { ATOM_CONFIGS } from '../types/molecule'
import { importFromJSON } from '../utils/moleculeUtils'

defineProps<{
  formula: string
  weight: number
  atomCount: number
  bondCount: number
  customPresets: MoleculeData[]
}>()

interface Measurement {
  id: string
  type: 'distance' | 'angle'
  value: number
  atomIds: string[]
}

const emit = defineEmits<{
  addAtom: [type: AtomType]
  setEditMode: [mode: 'select' | 'move' | 'rotate' | 'add' | 'measureDistance' | 'measureAngle']
  setDisplayMode: [mode: DisplayMode]
  clear: []
  deleteSelected: []
  loadPreset: [molecule: MoleculeData]
  autoDetectBonds: []
  exportJSON: []
  importJSON: [data: MoleculeData]
  exportPNG: []
  saveCustomPreset: [name: string]
  deleteCustomPreset: [index: number]
  dragAtomStart: [type: AtomType]
  dragAtomEnd: [position: { x: number; y: number; z: number } | null]
  clearMeasurements: []
}>()

const atomTypes: AtomType[] = ['H', 'C', 'N', 'O', 'S', 'Cl']
const currentEditMode = ref<'select' | 'move' | 'rotate' | 'add' | 'measureDistance' | 'measureAngle'>('select')
const currentDisplayMode = ref<DisplayMode>('ballAndStick')
const showPresets = ref(false)
const showCustomPresets = ref(false)
const showMeasurements = ref(false)
const fileInput = ref<HTMLInputElement | null>(null)
const customPresetName = ref('')
const draggedAtomType = ref<AtomType | null>(null)
const measurements = ref<Measurement[]>([])
const selectedAtomsForMeasure = ref<string[]>([])

const presetMolecules = ref<MoleculeData[]>([
  {
    name: '水 (H₂O)',
    atoms: [
      { id: 'o1', type: 'O', position: { x: 0, y: 0, z: 0 } },
      { id: 'h1', type: 'H', position: { x: 0.96, y: 0, z: 0 } },
      { id: 'h2', type: 'H', position: { x: -0.24, y: 0.93, z: 0 } }
    ],
    bonds: [
      { id: 'b1', atomId1: 'o1', atomId2: 'h1', type: 1 },
      { id: 'b2', atomId1: 'o1', atomId2: 'h2', type: 1 }
    ]
  },
  {
    name: '甲烷 (CH₄)',
    atoms: [
      { id: 'c1', type: 'C', position: { x: 0, y: 0, z: 0 } },
      { id: 'h1', type: 'H', position: { x: 0.63, y: 0.63, z: 0.63 } },
      { id: 'h2', type: 'H', position: { x: -0.63, y: -0.63, z: 0.63 } },
      { id: 'h3', type: 'H', position: { x: -0.63, y: 0.63, z: -0.63 } },
      { id: 'h4', type: 'H', position: { x: 0.63, y: -0.63, z: -0.63 } }
    ],
    bonds: [
      { id: 'b1', atomId1: 'c1', atomId2: 'h1', type: 1 },
      { id: 'b2', atomId1: 'c1', atomId2: 'h2', type: 1 },
      { id: 'b3', atomId1: 'c1', atomId2: 'h3', type: 1 },
      { id: 'b4', atomId1: 'c1', atomId2: 'h4', type: 1 }
    ]
  },
  {
    name: '二氧化碳 (CO₂)',
    atoms: [
      { id: 'c1', type: 'C', position: { x: 0, y: 0, z: 0 } },
      { id: 'o1', type: 'O', position: { x: 1.16, y: 0, z: 0 } },
      { id: 'o2', type: 'O', position: { x: -1.16, y: 0, z: 0 } }
    ],
    bonds: [
      { id: 'b1', atomId1: 'c1', atomId2: 'o1', type: 2 },
      { id: 'b2', atomId1: 'c1', atomId2: 'o2', type: 2 }
    ]
  },
  {
    name: '苯环 (C₆H₆)',
    atoms: [
      { id: 'c1', type: 'C', position: { x: 1.39, y: 0, z: 0 } },
      { id: 'c2', type: 'C', position: { x: 0.695, y: 1.204, z: 0 } },
      { id: 'c3', type: 'C', position: { x: -0.695, y: 1.204, z: 0 } },
      { id: 'c4', type: 'C', position: { x: -1.39, y: 0, z: 0 } },
      { id: 'c5', type: 'C', position: { x: -0.695, y: -1.204, z: 0 } },
      { id: 'c6', type: 'C', position: { x: 0.695, y: -1.204, z: 0 } },
      { id: 'h1', type: 'H', position: { x: 2.47, y: 0, z: 0 } },
      { id: 'h2', type: 'H', position: { x: 1.235, y: 2.14, z: 0 } },
      { id: 'h3', type: 'H', position: { x: -1.235, y: 2.14, z: 0 } },
      { id: 'h4', type: 'H', position: { x: -2.47, y: 0, z: 0 } },
      { id: 'h5', type: 'H', position: { x: -1.235, y: -2.14, z: 0 } },
      { id: 'h6', type: 'H', position: { x: 1.235, y: -2.14, z: 0 } }
    ],
    bonds: [
      { id: 'b1', atomId1: 'c1', atomId2: 'c2', type: 1 },
      { id: 'b2', atomId1: 'c2', atomId2: 'c3', type: 2 },
      { id: 'b3', atomId1: 'c3', atomId2: 'c4', type: 1 },
      { id: 'b4', atomId1: 'c4', atomId2: 'c5', type: 2 },
      { id: 'b5', atomId1: 'c5', atomId2: 'c6', type: 1 },
      { id: 'b6', atomId1: 'c6', atomId2: 'c1', type: 2 },
      { id: 'b7', atomId1: 'c1', atomId2: 'h1', type: 1 },
      { id: 'b8', atomId1: 'c2', atomId2: 'h2', type: 1 },
      { id: 'b9', atomId1: 'c3', atomId2: 'h3', type: 1 },
      { id: 'b10', atomId1: 'c4', atomId2: 'h4', type: 1 },
      { id: 'b11', atomId1: 'c5', atomId2: 'h5', type: 1 },
      { id: 'b12', atomId1: 'c6', atomId2: 'h6', type: 1 }
    ]
  },
  {
    name: '乙醇 (C₂H₅OH)',
    atoms: [
      { id: 'c1', type: 'C', position: { x: -0.8, y: 0, z: 0 } },
      { id: 'c2', type: 'C', position: { x: 0.7, y: 0, z: 0 } },
      { id: 'o1', type: 'O', position: { x: 1.4, y: 1.2, z: 0 } },
      { id: 'h1', type: 'H', position: { x: -1.1, y: 0.5, z: 0.9 } },
      { id: 'h2', type: 'H', position: { x: -1.1, y: 0.5, z: -0.9 } },
      { id: 'h3', type: 'H', position: { x: -1.1, y: -1.0, z: 0 } },
      { id: 'h4', type: 'H', position: { x: 1.0, y: -0.5, z: 0.9 } },
      { id: 'h5', type: 'H', position: { x: 1.0, y: -0.5, z: -0.9 } },
      { id: 'h6', type: 'H', position: { x: 2.35, y: 1.0, z: 0 } }
    ],
    bonds: [
      { id: 'b1', atomId1: 'c1', atomId2: 'c2', type: 1 },
      { id: 'b2', atomId1: 'c2', atomId2: 'o1', type: 1 },
      { id: 'b3', atomId1: 'c1', atomId2: 'h1', type: 1 },
      { id: 'b4', atomId1: 'c1', atomId2: 'h2', type: 1 },
      { id: 'b5', atomId1: 'c1', atomId2: 'h3', type: 1 },
      { id: 'b6', atomId1: 'c2', atomId2: 'h4', type: 1 },
      { id: 'b7', atomId1: 'c2', atomId2: 'h5', type: 1 },
      { id: 'b8', atomId1: 'o1', atomId2: 'h6', type: 1 }
    ]
  }
])



const setDisplayMode = (mode: DisplayMode) => {
  currentDisplayMode.value = mode
  emit('setDisplayMode', mode)
}

const loadPreset = (molecule: MoleculeData) => {
  emit('loadPreset', molecule)
  showPresets.value = false
}

const handleExportJSON = () => {
  emit('exportJSON')
}

const handleImportClick = () => {
  fileInput.value?.click()
}

const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      const data = importFromJSON(content)
      if (data) {
        emit('importJSON', data)
      }
    }
    reader.readAsText(file)
  }
  target.value = ''
}

const getAtomColor = (type: AtomType): string => {
  const color = ATOM_CONFIGS[type].color
  return '#' + color.toString(16).padStart(6, '0')
}

const handleSavePreset = () => {
  if (customPresetName.value.trim()) {
    emit('saveCustomPreset', customPresetName.value.trim())
    customPresetName.value = ''
  }
}

const handleDeletePreset = (index: number) => {
  emit('deleteCustomPreset', index)
}

const onDragStart = (type: AtomType, event: DragEvent) => {
  draggedAtomType.value = type
  emit('dragAtomStart', type)
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'copy'
    event.dataTransfer.setData('atomType', type)
  }
}

const onDragEnd = () => {
  draggedAtomType.value = null
  emit('dragAtomEnd', null)
}

const setEditMode = (mode: 'select' | 'move' | 'rotate' | 'add' | 'measureDistance' | 'measureAngle') => {
  currentEditMode.value = mode
  selectedAtomsForMeasure.value = []
  emit('setEditMode', mode)
}

const startMeasureDistance = () => {
  setEditMode('measureDistance')
  selectedAtomsForMeasure.value = []
}

const startMeasureAngle = () => {
  setEditMode('measureAngle')
  selectedAtomsForMeasure.value = []
}

const clearAllMeasurements = () => {
  measurements.value = []
  selectedAtomsForMeasure.value = []
  emit('clearMeasurements')
}

const addMeasurement = (measurement: Measurement) => {
  measurements.value.push(measurement)
  selectedAtomsForMeasure.value = []
  setEditMode('select')
}

const removeMeasurement = (index: number) => {
  measurements.value.splice(index, 1)
}

defineExpose({
  addMeasurement,
  selectedAtomsForMeasure
})
</script>

<template>
  <div class="control-panel">
    <div class="panel-section">
      <h3>分子信息</h3>
      <div class="info-grid">
        <div class="info-item">
          <span class="label">分子式:</span>
          <span class="value formula">{{ formula }}</span>
        </div>
        <div class="info-item">
          <span class="label">分子量:</span>
          <span class="value">{{ weight.toFixed(3) }} g/mol</span>
        </div>
        <div class="info-item">
          <span class="label">原子数:</span>
          <span class="value">{{ atomCount }}</span>
        </div>
        <div class="info-item">
          <span class="label">化学键:</span>
          <span class="value">{{ bondCount }}</span>
        </div>
      </div>
    </div>

    <div class="panel-section">
      <h3>编辑模式</h3>
      <div class="button-group">
        <button 
          :class="['mode-btn', { active: currentEditMode === 'select' }]"
          @click="setEditMode('select')"
        >
          选择
        </button>
        <button 
          :class="['mode-btn', { active: currentEditMode === 'move' }]"
          @click="setEditMode('move')"
        >
          移动
        </button>
        <button 
          :class="['mode-btn', { active: currentEditMode === 'rotate' }]"
          @click="setEditMode('rotate')"
        >
          旋转
        </button>
        <button 
          :class="['mode-btn', { active: currentEditMode === 'add' }]"
          @click="setEditMode('add')"
        >
          添加
        </button>
      </div>
    </div>

    <div class="panel-section">
      <h3>拖拽添加原子</h3>
      <p class="hint">拖拽原子到3D场景中放置</p>
      <div class="atom-grid">
        <div
          v-for="type in atomTypes"
          :key="type"
          class="atom-btn draggable"
          :style="{ backgroundColor: getAtomColor(type) }"
          draggable="true"
          @dragstart="onDragStart(type, $event)"
          @dragend="onDragEnd"
        >
          <span class="atom-symbol">{{ type }}</span>
          <span class="atom-name">{{ ATOM_CONFIGS[type].name }}</span>
        </div>
      </div>
    </div>

    <div class="panel-section">
      <h3>显示模式</h3>
      <div class="button-group">
        <button 
          :class="['mode-btn', { active: currentDisplayMode === 'ballAndStick' }]"
          @click="setDisplayMode('ballAndStick')"
        >
          球棍模型
        </button>
        <button 
          :class="['mode-btn', { active: currentDisplayMode === 'spaceFilling' }]"
          @click="setDisplayMode('spaceFilling')"
        >
          空间填充
        </button>
        <button 
          :class="['mode-btn', { active: currentDisplayMode === 'wireframe' }]"
          @click="setDisplayMode('wireframe')"
        >
          线框模式
        </button>
      </div>
    </div>

    <div class="panel-section">
      <h3>测量工具</h3>
      <div class="measurement-buttons">
        <button 
          :class="['mode-btn', { active: currentEditMode === 'measureDistance' }]"
          @click="startMeasureDistance"
        >
          测距离
        </button>
        <button 
          :class="['mode-btn', { active: currentEditMode === 'measureAngle' }]"
          @click="startMeasureAngle"
        >
          测角度
        </button>
      </div>
      <p v-if="currentEditMode === 'measureDistance'" class="hint">
        点击选择两个原子测量距离
      </p>
      <p v-if="currentEditMode === 'measureAngle'" class="hint">
        点击选择三个原子测量角度（先选中心原子）
      </p>
      <button class="action-btn" @click="showMeasurements = !showMeasurements">
        {{ showMeasurements ? '隐藏' : '显示' }}测量结果
      </button>
      <div v-if="showMeasurements && measurements.length > 0" class="measurement-list">
        <div
          v-for="(m, index) in measurements"
          :key="m.id"
          class="measurement-item"
        >
          <span class="measurement-type">{{ m.type === 'distance' ? '距离' : '角度' }}:</span>
          <span class="measurement-value">
            {{ m.type === 'distance' ? m.value.toFixed(2) + ' Å' : m.value.toFixed(1) + '°' }}
          </span>
          <button class="delete-btn small" @click="removeMeasurement(index)">×</button>
        </div>
      </div>
      <div v-if="measurements.length > 0" class="action-buttons">
        <button class="action-btn danger" @click="clearAllMeasurements">
          清除所有测量
        </button>
      </div>
    </div>

    <div class="panel-section">
      <h3>操作</h3>
      <div class="action-buttons">
        <button class="action-btn" @click="emit('autoDetectBonds')">
          自动检测化学键
        </button>
        <button class="action-btn delete" @click="emit('deleteSelected')">
          删除选中
        </button>
        <button class="action-btn danger" @click="emit('clear')">
          清空场景
        </button>
      </div>
    </div>

    <div class="panel-section">
      <h3>预设分子</h3>
      <button class="action-btn" @click="showPresets = !showPresets">
        {{ showPresets ? '隐藏预设' : '显示预设' }}
      </button>
      <div v-if="showPresets" class="preset-list">
        <button
          v-for="molecule in presetMolecules"
          :key="molecule.name"
          class="preset-btn"
          @click="loadPreset(molecule)"
        >
          {{ molecule.name }}
        </button>
      </div>
    </div>

    <div class="panel-section">
      <h3>自定义预设</h3>
      <button class="action-btn" @click="showCustomPresets = !showCustomPresets">
        {{ showCustomPresets ? '隐藏' : '管理预设' }}
      </button>
      <div v-if="showCustomPresets" class="custom-preset-section">
        <div class="save-preset-row">
          <input
            v-model="customPresetName"
            type="text"
            placeholder="预设名称"
            class="preset-input"
          />
          <button class="action-btn small" @click="handleSavePreset">
            保存
          </button>
        </div>
        <div v-if="customPresets.length > 0" class="preset-list">
          <div
            v-for="(molecule, index) in customPresets"
            :key="index"
            class="preset-item"
          >
            <button class="preset-btn" @click="loadPreset(molecule)">
              {{ molecule.name }}
            </button>
            <button class="delete-btn" @click="handleDeletePreset(index)">×</button>
          </div>
        </div>
        <p v-else class="empty-hint">暂无自定义预设</p>
      </div>
    </div>

    <div class="panel-section">
      <h3>导入/导出</h3>
      <div class="action-buttons">
        <button class="action-btn" @click="handleExportJSON">
          导出 JSON
        </button>
        <button class="action-btn" @click="handleImportClick">
          导入 JSON
        </button>
        <button class="action-btn" @click="emit('exportPNG')">
          导出截图
        </button>
      </div>
      <input
        ref="fileInput"
        type="file"
        accept=".json"
        style="display: none"
        @change="handleFileChange"
      />
    </div>
  </div>
</template>

<style scoped>
.control-panel {
  width: 280px;
  height: 100%;
  background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
  color: #fff;
  padding: 16px;
  overflow-y: auto;
  border-left: 1px solid #2a2a4a;
}

.panel-section {
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #2a2a4a;
}

.panel-section:last-child {
  border-bottom: none;
}

h3 {
  margin: 0 0 12px 0;
  font-size: 14px;
  color: #a0a0c0;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.hint {
  font-size: 11px;
  color: #8080a0;
  margin: -8px 0 8px 0;
}

.empty-hint {
  font-size: 12px;
  color: #606080;
  font-style: italic;
  margin: 8px 0;
}

.info-grid {
  display: grid;
  gap: 8px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 10px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
}

.label {
  color: #8080a0;
  font-size: 12px;
}

.value {
  color: #fff;
  font-weight: 500;
  font-size: 13px;
}

.formula {
  font-family: 'Courier New', monospace;
  font-size: 14px;
  color: #60a0ff;
}

.button-group {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.mode-btn {
  flex: 1;
  min-width: 60px;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  color: #c0c0d0;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 12px;
}

.mode-btn:hover {
  background: rgba(255, 255, 255, 0.15);
}

.mode-btn.active {
  background: #4a90d9;
  border-color: #4a90d9;
  color: #fff;
}

.atom-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.atom-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 8px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.atom-btn.draggable {
  cursor: grab;
}

.atom-btn.draggable:active {
  cursor: grabbing;
}

.atom-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

.atom-symbol {
  font-size: 18px;
  font-weight: bold;
  color: #fff;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
}

.atom-name {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.9);
  margin-top: 2px;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.action-btn {
  padding: 10px 16px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  color: #c0c0d0;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 13px;
  text-align: left;
}

.action-btn:hover {
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}

.action-btn.small {
  padding: 8px 12px;
  font-size: 12px;
  flex-shrink: 0;
}

.action-btn.delete {
  background: rgba(255, 100, 100, 0.2);
  border-color: rgba(255, 100, 100, 0.3);
}

.action-btn.delete:hover {
  background: rgba(255, 100, 100, 0.3);
}

.action-btn.danger {
  background: rgba(255, 50, 50, 0.2);
  border-color: rgba(255, 50, 50, 0.3);
}

.action-btn.danger:hover {
  background: rgba(255, 50, 50, 0.3);
}

.preset-list {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.preset-btn {
  padding: 10px 12px;
  background: rgba(74, 144, 217, 0.2);
  border: 1px solid rgba(74, 144, 217, 0.3);
  border-radius: 6px;
  color: #4a90d9;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 13px;
  text-align: left;
  flex: 1;
}

.preset-btn:hover {
  background: rgba(74, 144, 217, 0.3);
  color: #6ab0ff;
}

.custom-preset-section {
  margin-top: 10px;
}

.save-preset-row {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}

.preset-input {
  flex: 1;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  color: #fff;
  font-size: 13px;
}

.preset-input::placeholder {
  color: #8080a0;
}

.preset-item {
  display: flex;
  gap: 8px;
  align-items: center;
}

.delete-btn {
  width: 28px;
  height: 28px;
  background: rgba(255, 50, 50, 0.2);
  border: 1px solid rgba(255, 50, 50, 0.3);
  border-radius: 6px;
  color: #ff6666;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.delete-btn:hover {
  background: rgba(255, 50, 50, 0.3);
  color: #ff8888;
}

.delete-btn.small {
  width: 20px;
  height: 20px;
  font-size: 12px;
  flex-shrink: 0;
}

.measurement-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 10px;
}

.measurement-list {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 150px;
  overflow-y: auto;
}

.measurement-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  background: rgba(255, 255, 0, 0.1);
  border: 1px solid rgba(255, 255, 0, 0.2);
  border-radius: 6px;
  font-size: 12px;
}

.measurement-type {
  color: #cccc80;
  font-weight: 500;
}

.measurement-value {
  color: #ffff80;
  font-weight: bold;
  flex: 1;
}
</style>
