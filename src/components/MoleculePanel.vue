<template>
  <div class="molecule-panel">
    <h3>分子库</h3>
    <div class="molecule-list">
      <div
        v-for="molecule in molecules"
        :key="molecule.name"
        class="molecule-item"
        @click="loadMolecule(molecule)"
      >
        <span class="molecule-name">{{ molecule.name }}</span>
      </div>
    </div>
    <div class="custom-section">
      <h4>自定义分子</h4>
      <button class="save-btn" @click="saveCurrentMolecule" :disabled="!canSave">
        保存当前分子
      </button>
      <div class="custom-list">
        <div
          v-for="(molecule, index) in customMolecules"
          :key="index"
          class="molecule-item custom"
        >
          <span class="molecule-name" @click="loadMolecule(molecule)">
            {{ molecule.name }}
          </span>
          <button class="delete-btn" @click.stop="deleteCustomMolecule(index)">×</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { PRESET_MOLECULES } from '../config/molecules'
import type { MoleculeData } from '../types'

defineProps<{
  canSave: boolean
}>()

const emit = defineEmits<{
  (e: 'load', molecule: MoleculeData): void
  (e: 'save'): void
}>()

const molecules = PRESET_MOLECULES
const customMolecules = ref<MoleculeData[]>([])

const loadMolecule = (molecule: MoleculeData) => {
  emit('load', molecule)
}

const saveCurrentMolecule = () => {
  emit('save')
}

const addCustomMolecule = (molecule: MoleculeData) => {
  customMolecules.value.push(molecule)
}

const deleteCustomMolecule = (index: number) => {
  customMolecules.value.splice(index, 1)
}

defineExpose({
  addCustomMolecule
})
</script>

<style scoped>
.molecule-panel {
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
  margin: 16px 0 8px 0;
  font-size: 12px;
  color: #aaa;
}

.molecule-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.molecule-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
}

.molecule-item:hover {
  background: rgba(136, 204, 255, 0.15);
  transform: translateX(4px);
}

.molecule-item.custom {
  padding-right: 8px;
}

.molecule-name {
  font-size: 13px;
}

.delete-btn {
  width: 20px;
  height: 20px;
  border: none;
  background: rgba(255, 100, 100, 0.3);
  color: #ff6666;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  line-height: 1;
  transition: all 0.2s;
}

.delete-btn:hover {
  background: rgba(255, 100, 100, 0.5);
}

.custom-section {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.save-btn {
  width: 100%;
  padding: 8px 12px;
  background: linear-gradient(135deg, #4488ff, #2266cc);
  border: none;
  border-radius: 6px;
  color: #fff;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.save-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, #5599ff, #3377dd);
  transform: translateY(-1px);
}

.save-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.custom-list {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
</style>
