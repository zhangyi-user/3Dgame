<template>
  <div class="modal-overlay" v-if="visible" @click.self="$emit('close')">
    <div class="modal">
      <h3>编辑化学键</h3>
      <div class="bond-info">
        <p>原子: {{ bondInfo?.atom1Id?.slice(-4) }} - {{ bondInfo?.atom2Id?.slice(-4) }}</p>
      </div>
      <div class="bond-type-selector">
        <label>键类型:</label>
        <div class="type-options">
          <button 
            v-for="type in bondTypes" 
            :key="type.value"
            :class="['type-btn', { active: selectedType === type.value }]"
            @click="selectedType = type.value"
          >
            {{ type.label }}
          </button>
        </div>
      </div>
      <div class="modal-actions">
        <button class="btn delete" @click="$emit('delete')">删除键</button>
        <div class="right-actions">
          <button class="btn cancel" @click="$emit('close')">取消</button>
          <button class="btn confirm" @click="confirmChange">确定</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Bond, BondType } from '../types'

const props = defineProps<{
  visible: boolean
  bondInfo: Bond | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'confirm', type: BondType): void
  (e: 'delete'): void
}>()

const selectedType = ref<BondType>('single')

const bondTypes: Array<{ value: BondType; label: string }> = [
  { value: 'single', label: '单键' },
  { value: 'double', label: '双键' },
  { value: 'triple', label: '三键' }
]

watch(() => props.bondInfo, (newVal) => {
  if (newVal) {
    selectedType.value = newVal.type
  }
})

const confirmChange = () => {
  emit('confirm', selectedType.value)
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: rgba(40, 40, 50, 0.98);
  border-radius: 12px;
  padding: 24px;
  min-width: 320px;
  color: #fff;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
}

h3 {
  margin: 0 0 16px 0;
  font-size: 16px;
  color: #88ccff;
}

.bond-info {
  margin-bottom: 16px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
}

.bond-info p {
  margin: 0;
  font-size: 13px;
  color: #aaa;
}

.bond-type-selector {
  margin-bottom: 20px;
}

.bond-type-selector label {
  display: block;
  margin-bottom: 8px;
  font-size: 12px;
  color: #888;
}

.type-options {
  display: flex;
  gap: 8px;
}

.type-btn {
  flex: 1;
  padding: 10px;
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  color: #fff;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.type-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.type-btn.active {
  background: rgba(136, 204, 255, 0.2);
  border-color: #88ccff;
  color: #88ccff;
}

.modal-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.right-actions {
  display: flex;
  gap: 8px;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn.cancel {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.btn.cancel:hover {
  background: rgba(255, 255, 255, 0.15);
}

.btn.confirm {
  background: linear-gradient(135deg, #4488ff, #2266cc);
  color: #fff;
}

.btn.confirm:hover {
  background: linear-gradient(135deg, #5599ff, #3377dd);
}

.btn.delete {
  background: rgba(255, 100, 100, 0.2);
  color: #ff6666;
}

.btn.delete:hover {
  background: rgba(255, 100, 100, 0.3);
}
</style>
