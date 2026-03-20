<script setup lang="ts">
import { ref, computed } from 'vue';
import ThreeScene from './components/ThreeScene.vue';
import { AtomType, MoleculeData, PRESET_MOLECULES, DisplayMode, ATOM_CONFIG, SelectionState, Measurement, BondType } from './types';
const sceneRef = ref<InstanceType<typeof ThreeScene> | null>(null);
const showAtomPanel = ref(true);
const showDataPanel = ref(true);
const showMoleculePanel = ref(true);
const selectionState = ref<SelectionState>({ atoms: [], bonds: [] });
const measurements = ref<Measurement[]>([]);
const moleculeData = ref<MoleculeData>({ name: '未命名分子', atoms: [], bonds: [] });
const moleculeName = ref('');
const selectedAtomType = ref<AtomType>('C');
const displayMode = ref<DisplayMode>('ball-stick');
const bondThreshold = ref(2.0);
const atomTypes: AtomType[] = ['H', 'C', 'N', 'O', 'S', 'Cl'];
const displayModes: { value: DisplayMode; label: string }[] = [
 { value: 'ball-stick', label: '球棍模型' },
 { value: 'space-filling', label: '空间填充' },
 { value: 'wireframe', label: '线框模式' },
];
const selectedBondType = ref<BondType>('single');
const bondTypes: { value: BondType; label: string }[] = [
 { value: 'single', label: '单键' },
 { value: 'double', label: '双键' },
 { value: 'triple', label: '三键' },
];
const atomCount = computed(() => moleculeData.value.atoms.length);
const bondCount = computed(() => moleculeData.value.bonds.length);
const formula = computed(() => {
 const count: Record<string, number> = {};
 moleculeData.value.atoms.forEach(atom => {
 count[atom.type] = (count[atom.type] || 0) + 1;
 });
 return Object.entries(count)
 .map(([type, num]) => `${type}${num > 1 ? num : ''}`)
 .join('');
});
const molecularWeight = computed(() => {
 const weights: Record<string, number> = {
 H: 1.008, C: 12.011, N: 14.007, O: 15.999, S: 32.065, Cl: 35.453
 };
 return moleculeData.value.atoms.reduce((sum, atom) => sum + weights[atom.type], 0).toFixed(3);
});
const addAtom = (type: AtomType, position?: { x: number; y: number; z: number }) => {
 sceneRef.value?.addAtom(type, position);
};

const draggedAtomType = ref<AtomType | null>(null);
const onDragStart = (type: AtomType, event: DragEvent) => {
 draggedAtomType.value = type;
 if (event.dataTransfer) {
 event.dataTransfer.effectAllowed = 'copy';
 event.dataTransfer.setData('text/plain', type);
 }
};
const onDrop = (event: DragEvent) => {
 event.preventDefault();
 if (draggedAtomType.value && sceneRef.value) {
 const rect = sceneRef.value.$el.getBoundingClientRect();
 const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
 const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
 sceneRef.value.addAtomAtScreenPosition(draggedAtomType.value, x, y);
 }
 draggedAtomType.value = null;
};
const onDragOver = (event: DragEvent) => {
 event.preventDefault();
 if (event.dataTransfer) {
 event.dataTransfer.dropEffect = 'copy';
 }
};
const deleteSelected = () => {
 sceneRef.value?.deleteSelected();
};
const loadMolecule = (molecule: MoleculeData) => {
 sceneRef.value?.loadMolecule(molecule);
 moleculeName.value = molecule.name;
};
const clearScene = () => {
 sceneRef.value?.clearScene();
 moleculeName.value = '';
};
const changeDisplayMode = (mode: DisplayMode) => {
 sceneRef.value?.changeDisplayMode(mode);
};
const handleSelectionChange = (selection: SelectionState) => {
 selectionState.value = selection;
};
const handleMoleculeChange = (molecule: MoleculeData) => {
 moleculeData.value = molecule;
};
const handleMeasurementsChange = (m: Measurement[]) => {
 measurements.value = m;
};
const measureDistance = () => {
 sceneRef.value?.measureDistance();
};
const measureAngle = () => {
 sceneRef.value?.measureAngle();
};
const clearMeasurements = () => {
 sceneRef.value?.clearMeasurements();
};
const exportToJSON = () => {
 sceneRef.value?.exportToJSON();
};
const importFromJSON = (event: Event) => {
 const file = (event.target as HTMLInputElement).files?.[0];
 if (file) {
 sceneRef.value?.importFromJSON(file);
 moleculeName.value = file.name.replace('.json', '');
 }
};
const exportToPNG = () => {
 sceneRef.value?.exportToPNG();
};
const savePreset = () => {
 if (!moleculeName.value.trim()) {
 alert('请输入分子名称');
 return;
 }
 const preset: MoleculeData = {
 name: moleculeName.value,
 atoms: [...moleculeData.value.atoms],
 bonds: [...moleculeData.value.bonds],
 };
 const presets = JSON.parse(localStorage.getItem('customPresets') || '[]');
 presets.push(preset);
 localStorage.setItem('customPresets', JSON.stringify(presets));
 alert(`分子 "${preset.name}" 已保存到本地预设`);
};
const customPresets = ref<MoleculeData[]>([]);
const loadCustomPresets = () => {
 customPresets.value = JSON.parse(localStorage.getItem('customPresets') || '[]');
};
loadCustomPresets();
const updateBondType = () => {
 if (selectionState.value.atoms.length === 2) {
 const atom1 = selectionState.value.atoms[0];
 const atom2 = selectionState.value.atoms[1];
 const bond = moleculeData.value.bonds.find(b => (b.atom1Id === atom1 && b.atom2Id === atom2) ||
 (b.atom1Id === atom2 && b.atom2Id === atom1));
 if (bond) {
 sceneRef.value?.changeBondType(bond.id, selectedBondType.value);
 }
 else {
 alert('所选原子之间没有化学键');
 }
 }
 else {
 alert('请选择两个原子来修改键类型');
 }
};
const updateBondThreshold = () => {
 if (sceneRef.value) {
 sceneRef.value.bondThreshold = bondThreshold.value;
 }
};
const setMoveMode = () => {
 if (sceneRef.value) {
 sceneRef.value.transformMode = 'move';
 }
};
const setRotateMode = () => {
 if (sceneRef.value) {
 sceneRef.value.transformMode = 'rotate';
 }
};
</script>

<template>
 <div class="app">
 <header class="header">
 <h1>分子结构3D可视化编辑器</h1>
 <div class="header-actions">
 <button @click="exportToJSON" class="btn btn-primary">导出JSON</button>
 <label class="btn btn-secondary">
 导入JSON
 <input type="file" accept=".json" @change="importFromJSON" style="display:none">
 </label>
 <button @click="exportToPNG" class="btn btn-success">导出PNG</button>
 <button @click="savePreset" class="btn btn-info">保存预设</button>
 </div>
 </header>

 <div class="main-content">
 <aside class="sidebar left-sidebar" v-show="showAtomPanel">
 <div class="panel">
 <h3>原子类型</h3>
 <div class="atom-grid">
 <div v-for="type in atomTypes" :key="type" class="atom-btn" :class="{ active: selectedAtomType === type }" @click="selectedAtomType = type; addAtom(type)" :style="{ backgroundColor: `#${ATOM_CONFIG[type].color.toString(16).padStart(6, '0')}` }" draggable="true" @dragstart="onDragStart(type, $event)">
 {{ type }}
 <span>{{ ATOM_CONFIG[type].name }}</span>
 </div>
 </div>
 </div>

 <div class="panel">
 <h3>显示模式</h3>
 <div class="mode-buttons">
 <button v-for="mode in displayModes" :key="mode.value" class="mode-btn" :class="{ active: displayMode === mode.value }" @click="displayMode = mode.value; changeDisplayMode(mode.value)">
 {{ mode.label }}
 </button>
 </div>
 </div>

 <div class="panel">
 <h3>变换模式</h3>
 <div class="mode-buttons">
 <button class="mode-btn" :class="{ active: sceneRef?.transformMode === 'move' }" @click="setMoveMode">
 🖐️ 移动
 </button>
 <button class="mode-btn" :class="{ active: sceneRef?.transformMode === 'rotate' }" @click="setRotateMode">
 🔄 旋转
 </button>
 </div>
 </div>

 <div class="panel">
 <h3>编辑操作</h3>
 <div class="action-buttons">
 <button @click="deleteSelected" class="btn btn-danger" :disabled="selectionState.atoms.length === 0 && selectionState.bonds.length === 0">
 删除选中 (原子: {{ selectionState.atoms.length }}, 键: {{ selectionState.bonds.length }})
 </button>
 <button @click="clearScene" class="btn btn-warning">
 清空场景
 </button>
 </div>
 </div>

 <div class="panel">
 <h3>测量工具</h3>
 <div class="action-buttons">
 <button @click="measureDistance" class="btn btn-info" :disabled="selectionState.atoms.length !== 2">
 测量距离 (需选2个原子)
 </button>
 <button @click="measureAngle" class="btn btn-info" :disabled="selectionState.atoms.length !== 3">
 测量角度 (需选3个原子)
 </button>
 <button @click="clearMeasurements" class="btn btn-secondary" :disabled="measurements.length === 0">
 清除测量
 </button>
 </div>
 <div v-if="measurements.length > 0" class="measurements-list">
 <div v-for="(m, i) in measurements" :key="i" class="measurement-item">
 {{ m.type === 'distance' ? '距离' : '角度' }}:
 <strong>{{ m.type === 'distance' ? m.value.toFixed(3) + ' Å' : m.value.toFixed(2) + '°' }}</strong>
 </div>
 </div>
 </div>

 <div class="panel">
 <h3>键类型修改</h3>
 <div class="bond-type-selector">
 <select v-model="selectedBondType">
 <option v-for="type in bondTypes" :key="type.value" :value="type.value">
 {{ type.label }}
 </option>
 </select>
 <button @click="updateBondType" class="btn btn-primary" :disabled="selectionState.atoms.length !== 2">
 应用
 </button>
 </div>
 </div>

 <div class="panel">
 <h3>自动成键阈值</h3>
 <div class="slider-container">
 <input type="range" v-model="bondThreshold" min="1" max="3" step="0.1" @change="updateBondThreshold">
 <span>{{ bondThreshold.toFixed(1) }} Å</span>
 </div>
 </div>
 </aside>

 <main class="scene-container" @drop="onDrop" @dragover="onDragOver">
 <ThreeScene ref="sceneRef" @selectionChange="handleSelectionChange" @moleculeChange="handleMoleculeChange" @measurementsChange="handleMeasurementsChange" />
 </main>

 <aside class="sidebar right-sidebar" v-show="showMoleculePanel || showDataPanel">
 <div class="panel" v-show="showMoleculePanel">
 <h3>预设分子</h3>
 <div class="molecule-list">
 <button v-for="mol in PRESET_MOLECULES" :key="mol.name" class="molecule-btn" @click="loadMolecule(mol)">
 {{ mol.name }}
 </button>
 </div>
 <div v-if="customPresets.length > 0">
 <h4>自定义预设</h4>
 <div class="molecule-list">
 <button v-for="mol in customPresets" :key="mol.name" class="molecule-btn" @click="loadMolecule(mol)">
 {{ mol.name }}
 </button>
 </div>
 </div>
 </div>

 <div class="panel" v-show="showDataPanel">
 <h3>分子信息</h3>
 <div class="info-item">
 <label>名称:</label>
 <input v-model="moleculeName" placeholder="输入分子名称" />
 </div>
 <div class="info-item">
 <label>分子式:</label>
 <span>{{ formula || '-' }}</span>
 </div>
 <div class="info-item">
 <label>分子量:</label>
 <span>{{ molecularWeight || '-' }} g/mol</span>
 </div>
 <div class="info-item">
 <label>原子数:</label>
 <span>{{ atomCount }}</span>
 </div>
 <div class="info-item">
 <label>化学键数:</label>
 <span>{{ bondCount }}</span>
 </div>
 </div>

 <div class="panel" v-if="selectionState.atoms.length > 0">
 <h3>选中信息</h3>
 <div class="info-item">
 <label>选中原子:</label>
 <span>{{ selectionState.atoms.length }} 个</span>
 </div>
 <div class="selected-atoms">
 <div v-for="id in selectionState.atoms" :key="id" class="selected-atom">
 {{ moleculeData.atoms.find(a => a.id === id)?.type }}
 </div>
 </div>
 <p class="hint">按住 Ctrl 点击可多选，拖拽可移动原子</p>
 </div>
 </aside>
 </div>

 <footer class="footer">
 <div class="toggle-buttons">
 <button @click="showAtomPanel = !showAtomPanel" :class="{ active: showAtomPanel }">
 原子面板
 </button>
 <button @click="showMoleculePanel = !showMoleculePanel" :class="{ active: showMoleculePanel }">
 分子库
 </button>
 <button @click="showDataPanel = !showDataPanel" :class="{ active: showDataPanel }">
 数据面板
 </button>
 </div>
 <div class="instructions">
 <span>🖱️ 左键旋转 | 右键平移 | 滚轮缩放 | 点击选择原子 | Ctrl+点击多选</span>
 </div>
 </footer>
 </div>
</template>

<style scoped>
* {
 margin: 0;
 padding: 0;
 box-sizing: border-box;
}

.app {
 width: 100vw;
 height: 100vh;
 display: flex;
 flex-direction: column;
 background: #0a0a1a;
 color: #fff;
 overflow: hidden;
}

.header {
 display: flex;
 justify-content: space-between;
 align-items: center;
 padding: 12px 24px;
 background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
 border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.header h1 {
 font-size: 20px;
 font-weight: 600;
 background: linear-gradient(90deg, #4facfe 0%, #00f2fe 100%);
 -webkit-background-clip: text;
 -webkit-text-fill-color: transparent;
 background-clip: text;
}

.header-actions {
 display: flex;
 gap: 12px;
}

.btn {
 padding: 8px 16px;
 border: none;
 border-radius: 6px;
 cursor: pointer;
 font-size: 14px;
 font-weight: 500;
 transition: all 0.2s;
 display: inline-flex;
 align-items: center;
 gap: 6px;
}

.btn:hover {
 transform: translateY(-1px);
 box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.btn-primary {
 background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
 color: #000;
}

.btn-secondary {
 background: rgba(255, 255, 255, 0.1);
 color: #fff;
 border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn-success {
 background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
 color: #000;
}

.btn-danger {
 background: linear-gradient(135deg, #eb3349 0%, #f45c43 100%);
 color: #fff;
}

.btn-warning {
 background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
 color: #000;
}

.btn-info {
 background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
 color: #fff;
}

.btn:disabled {
 opacity: 0.5;
 cursor: not-allowed;
 transform: none;
}

.main-content {
 flex: 1;
 display: flex;
 overflow: hidden;
}

.sidebar {
 width: 280px;
 background: rgba(26, 26, 46, 0.95);
 border: 1px solid rgba(255, 255, 255, 0.1);
 overflow-y: auto;
 padding: 16px;
 display: flex;
 flex-direction: column;
 gap: 16px;
}

.left-sidebar {
 border-right: none;
}

.right-sidebar {
 border-left: none;
}

.panel {
 background: rgba(255, 255, 255, 0.03);
 border-radius: 12px;
 padding: 16px;
 border: 1px solid rgba(255, 255, 255, 0.05);
}

.panel h3 {
 font-size: 14px;
 font-weight: 600;
 margin-bottom: 12px;
 color: #4facfe;
 text-transform: uppercase;
 letter-spacing: 0.5px;
}

.panel h4 {
 font-size: 12px;
 font-weight: 600;
 margin: 12px 0 8px;
 color: #00f2fe;
}

.atom-grid {
 display: grid;
 grid-template-columns: repeat(3, 1fr);
 gap: 8px;
}

.atom-btn {
 aspect-ratio: 1;
 border: 2px solid transparent;
 border-radius: 10px;
 cursor: pointer;
 display: flex;
 flex-direction: column;
 align-items: center;
 justify-content: center;
 font-size: 18px;
 font-weight: bold;
 color: #000;
 transition: all 0.2s;
 text-shadow: 0 0 4px rgba(255, 255, 255, 0.5);
}

.atom-btn:hover {
 transform: scale(1.05);
 box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.atom-btn.active {
 border-color: #4facfe;
 box-shadow: 0 0 20px rgba(79, 172, 254, 0.5);
}

.atom-btn span {
 font-size: 10px;
 font-weight: normal;
 margin-top: 2px;
}

.mode-buttons,
.action-buttons {
 display: flex;
 flex-direction: column;
 gap: 8px;
}

.mode-btn,
.molecule-btn {
 padding: 10px 16px;
 background: rgba(255, 255, 255, 0.05);
 border: 1px solid rgba(255, 255, 255, 0.1);
 border-radius: 8px;
 color: #fff;
 cursor: pointer;
 transition: all 0.2s;
 text-align: left;
 font-size: 13px;
}

.mode-btn:hover,
.molecule-btn:hover {
 background: rgba(79, 172, 254, 0.2);
 border-color: #4facfe;
}

.mode-btn.active {
 background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
 color: #000;
 border-color: transparent;
}

.molecule-list {
 display: flex;
 flex-direction: column;
 gap: 6px;
}

.info-item {
 display: flex;
 justify-content: space-between;
 align-items: center;
 padding: 8px 0;
 border-bottom: 1px solid rgba(255, 255, 255, 0.05);
 font-size: 13px;
}

.info-item label {
 color: rgba(255, 255, 255, 0.6);
}

.info-item span {
 font-weight: 600;
 color: #4facfe;
}

.info-item input {
 background: rgba(255, 255, 255, 0.05);
 border: 1px solid rgba(255, 255, 255, 0.1);
 border-radius: 4px;
 padding: 4px 8px;
 color: #fff;
 font-size: 13px;
 width: 120px;
}

.selected-atoms {
 display: flex;
 flex-wrap: wrap;
 gap: 6px;
 margin-top: 8px;
}

.selected-atom {
 padding: 4px 10px;
 background: rgba(79, 172, 254, 0.2);
 border: 1px solid #4facfe;
 border-radius: 12px;
 font-size: 12px;
 font-weight: 600;
 color: #4facfe;
}

.hint {
 font-size: 11px;
 color: rgba(255, 255, 255, 0.5);
 margin-top: 12px;
 line-height: 1.4;
}

.slider-container {
 display: flex;
 align-items: center;
 gap: 12px;
}

.slider-container input[type="range"] {
 flex: 1;
 height: 6px;
 -webkit-appearance: none;
 background: rgba(255, 255, 255, 0.1);
 border-radius: 3px;
 outline: none;
}

.slider-container input[type="range"]::-webkit-slider-thumb {
 -webkit-appearance: none;
 width: 16px;
 height: 16px;
 background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
 border-radius: 50%;
 cursor: pointer;
}

.slider-container span {
 font-size: 13px;
 font-weight: 600;
 color: #4facfe;
 min-width: 50px;
 text-align: right;
}

.bond-type-selector {
 display: flex;
 gap: 8px;
}

.bond-type-selector select {
 flex: 1;
 padding: 8px 12px;
 background: rgba(255, 255, 255, 0.05);
 border: 1px solid rgba(255, 255, 255, 0.1);
 border-radius: 6px;
 color: #fff;
 font-size: 13px;
 cursor: pointer;
}

.bond-type-selector select option {
 background: #1a1a2e;
}

.measurements-list {
 margin-top: 12px;
 display: flex;
 flex-direction: column;
 gap: 6px;
}

.measurement-item {
 padding: 8px 12px;
 background: rgba(102, 126, 234, 0.1);
 border: 1px solid rgba(102, 126, 234, 0.3);
 border-radius: 6px;
 font-size: 12px;
 display: flex;
 justify-content: space-between;
 align-items: center;
}

.measurement-item strong {
 color: #667eea;
 font-size: 14px;
}

.scene-container {
 flex: 1;
 position: relative;
}

.footer {
 background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
 border-top: 1px solid rgba(255, 255, 255, 0.1);
 padding: 12px 24px;
 display: flex;
 justify-content: space-between;
 align-items: center;
}

.toggle-buttons {
 display: flex;
 gap: 8px;
}

.toggle-buttons button {
 padding: 6px 16px;
 background: rgba(255, 255, 255, 0.05);
 border: 1px solid rgba(255, 255, 255, 0.1);
 border-radius: 6px;
 color: #fff;
 cursor: pointer;
 font-size: 13px;
 transition: all 0.2s;
}

.toggle-buttons button:hover {
 background: rgba(255, 255, 255, 0.1);
}

.toggle-buttons button.active {
 background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
 color: #000;
 border-color: transparent;
}

.instructions {
 font-size: 12px;
 color: rgba(255, 255, 255, 0.5);
}

.instructions span {
 display: flex;
 align-items: center;
 gap: 4px;
}

::-webkit-scrollbar {
 width: 6px;
}

::-webkit-scrollbar-track {
 background: rgba(255, 255, 255, 0.02);
}

::-webkit-scrollbar-thumb {
 background: rgba(255, 255, 255, 0.1);
 border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
 background: rgba(255, 255, 255, 0.2);
}
</style>
