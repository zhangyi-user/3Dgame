<template>
  <div class="atom-panel">
    <h3>原子库</h3>
    <div class="atom-list">
      <div
        v-for="config in atomConfigs"
        :key="config.symbol"
        class="atom-item"
        draggable="true"
        @dragstart="onDragStart($event, config.symbol)"
        @click="selectAtom(config.symbol)"
        :class="{ selected: selectedAtom === config.symbol }"
      >
        <div 
          class="atom-sphere" 
          :style="{ backgroundColor: getColorStyle(config.color) }"
        ></div>
        <div class="atom-info">
          <span class="atom-symbol">{{ config.symbol }}</span>
          <span class="atom-name">{{ config.name }}</span>
        </div>
      </div>
    </div>
    
    <div class="placement-mode">
      <h4>放置模式</h4>
      <div class="mode-toggle">
        <button 
          :class="['mode-btn', { active: placementMode === 'smart' }]"
          @click="setPlacementMode('smart')"
        >
          智能放置
        </button>
        <button 
          :class="['mode-btn', { active: placementMode === 'free' }]"
          @click="setPlacementMode('free')"
        >
          任意放置
        </button>
      </div>
      <p class="mode-hint">
        {{ placementMode === 'smart' ? '新原子会自动放置在最近原子附近' : '新原子放置在点击位置' }}
      </p>
    </div>
    
    <div class="current-selection" v-if="selectedAtom">
      <h4>当前选中</h4>
      <div class="selected-atom">
        <div 
          class="atom-sphere" 
          :style="{ backgroundColor: getColorStyle(getAtomConfig(selectedAtom).color) }"
        ></div>
        <span>{{ getAtomConfig(selectedAtom).symbol }} - {{ getAtomConfig(selectedAtom).name }}</span>
      </div>
    </div>
    
    <div class="atom-hint">
      点击选择后点击场景添加，或拖拽到场景中
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ATOM_CONFIGS } from '../config/atoms'
import type { AtomType } from '../types'

const emit = defineEmits<{
  (e: 'select', type: AtomType): void
  (e: 'dragStart', type: AtomType, event: DragEvent): void
  (e: 'placementModeChange', mode: 'smart' | 'free'): void
}>()

const atomConfigs = Object.values(ATOM_CONFIGS)
const selectedAtom = ref<AtomType | null>(null)
const placementMode = ref<'smart' | 'free'>('smart')

const getColorStyle = (color: number): string => {
  return `#${color.toString(16).padStart(6, '0')}`
}

const getAtomConfig = (type: AtomType) => {
  return ATOM_CONFIGS[type]
}

const selectAtom = (type: AtomType) => {
  selectedAtom.value = type
  emit('select', type)
}

const setPlacementMode = (mode: 'smart' | 'free') => {
  placementMode.value = mode
  emit('placementModeChange', mode)
}

const onDragStart = (event: DragEvent, type: AtomType) => {
  event.dataTransfer!.setData('atomType', type)
  event.dataTransfer!.setData('placementMode', placementMode.value)
  emit('dragStart', type, event)
}

defineExpose({
  selectedAtom,
  placementMode
})
</script>

<style scoped>
.atom-panel {
  background: rgba(30, 30, 40, 0.95);
  border-radius: 8px;
  padding: 16px;
  color: #fff;
  backdrop-filter: blur(10px);
}

h3 {
  margin: 0 0 12px 0;
  font-size: 14px;
  color: #88ccff;
  border-bottom: 1px solid rgba(136, 204, 255, 0.3);
  padding-bottom: 8px;
}

h4 {
  margin: 0 0 8px 0;
  font-size: 12px;
  color: #aaa;
}

.atom-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.atom-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
  cursor: grab;
  transition: all 0.2s;
  border: 2px solid transparent;
}

.atom-item:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateX(4px);
}

.atom-item.selected {
  border-color: #88ccff;
  background: rgba(136, 204, 255, 0.15);
}

.atom-item:active {
  cursor: grabbing;
}

.atom-sphere {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  box-shadow: 
    inset -4px -4px 8px rgba(0, 0, 0, 0.3),
    inset 4px 4px 8px rgba(255, 255, 255, 0.2),
    0 2px 8px rgba(0, 0, 0, 0.3);
  flex-shrink: 0;
}

.atom-info {
  display: flex;
  flex-direction: column;
}

.atom-symbol {
  font-size: 16px;
  font-weight: bold;
}

.atom-name {
  font-size: 12px;
  color: #aaa;
}

.placement-mode {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.mode-toggle {
  display: flex;
  gap: 8px;
}

.mode-toggle .mode-btn {
  flex: 1;
  padding: 6px 10px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 4px;
  color: #aaa;
  font-size: 11px;
  cursor: pointer;
  transition: all 0.2s;
}

.mode-toggle .mode-btn:hover {
  background: rgba(255, 255, 255, 0.12);
}

.mode-toggle .mode-btn.active {
  background: rgba(136, 204, 255, 0.2);
  border-color: #88ccff;
  color: #88ccff;
}

.mode-hint {
  margin: 8px 0 0 0;
  font-size: 10px;
  color: #666;
  line-height: 1.4;
}

.current-selection {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.selected-atom {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  background: rgba(136, 204, 255, 0.1);
  border-radius: 6px;
  border: 1px solid rgba(136, 204, 255, 0.3);
}

.selected-atom .atom-sphere {
  width: 24px;
  height: 24px;
}

.selected-atom span {
  font-size: 13px;
  color: #88ccff;
}

.atom-hint {
  margin-top: 12px;
  font-size: 11px;
  color: #888;
  text-align: center;
  padding: 8px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 4px;
}
</style>
