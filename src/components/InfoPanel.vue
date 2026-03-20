<template>
  <div class="info-panel">
    <h3>分子信息</h3>
    <div class="info-grid">
      <div class="info-item">
        <span class="label">分子式</span>
        <span class="value">{{ info.formula || '-' }}</span>
      </div>
      <div class="info-item">
        <span class="label">分子量</span>
        <span class="value">{{ info.molecularWeight ? info.molecularWeight.toFixed(3) + ' g/mol' : '-' }}</span>
      </div>
      <div class="info-item">
        <span class="label">原子数</span>
        <span class="value">{{ info.atomCount || 0 }}</span>
      </div>
      <div class="info-item">
        <span class="label">化学键数</span>
        <span class="value">{{ info.bondCount || 0 }}</span>
      </div>
    </div>

    <div class="selection-info" v-if="selectedAtoms.length > 0">
      <h4>选中原子</h4>
      <div class="selected-list">
        <div 
          v-for="atom in selectedAtoms" 
          :key="atom.id" 
          class="selected-item"
        >
          <span class="atom-type">{{ atom.type }}</span>
          <span class="atom-pos">
            ({{ atom.position.x.toFixed(2) }}, 
             {{ atom.position.y.toFixed(2) }}, 
             {{ atom.position.z.toFixed(2) }})
          </span>
        </div>
      </div>
    </div>

    <div class="bond-list" v-if="bonds.length > 0">
      <h4>化学键列表</h4>
      <div class="bonds">
        <div 
          v-for="bond in bonds" 
          :key="bond.id" 
          class="bond-item"
          @click="$emit('selectBond', bond.id)"
        >
          <span class="bond-atoms">{{ getBondLabel(bond) }}</span>
          <span class="bond-type">{{ getBondTypeName(bond.type) }}</span>
          <button class="edit-bond-btn" @click.stop="$emit('editBond', bond.id)">编辑</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Atom, Bond, MoleculeInfo, BondType } from '../types'

defineProps<{
  info: MoleculeInfo
  selectedAtoms: Atom[]
  bonds: Bond[]
}>()

defineEmits<{
  (e: 'selectBond', bondId: string): void
  (e: 'editBond', bondId: string): void
}>()

const getBondLabel = (bond: Bond): string => {
  return `${bond.atom1Id.slice(-3)} - ${bond.atom2Id.slice(-3)}`
}

const getBondTypeName = (type: BondType): string => {
  const names: Record<BondType, string> = {
    single: '单键',
    double: '双键',
    triple: '三键'
  }
  return names[type]
}
</script>

<style scoped>
.info-panel {
  background: rgba(30, 30, 40, 0.95);
  border-radius: 8px;
  padding: 16px;
  color: #fff;
  backdrop-filter: blur(10px);
  max-height: 400px;
  overflow-y: auto;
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

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.info-item {
  display: flex;
  flex-direction: column;
  padding: 8px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 4px;
}

.label {
  font-size: 11px;
  color: #888;
}

.value {
  font-size: 14px;
  font-weight: bold;
  margin-top: 4px;
}

.selection-info {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.selected-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.selected-item {
  display: flex;
  justify-content: space-between;
  padding: 6px 8px;
  background: rgba(136, 204, 255, 0.1);
  border-radius: 4px;
  font-size: 12px;
}

.atom-type {
  font-weight: bold;
  color: #88ccff;
}

.atom-pos {
  color: #aaa;
  font-size: 11px;
}

.bond-list {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.bonds {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.bond-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 8px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 4px;
  cursor: pointer;
  transition: background 0.2s;
}

.bond-item:hover {
  background: rgba(255, 255, 255, 0.08);
}

.bond-atoms {
  font-size: 12px;
  color: #ccc;
}

.bond-type {
  font-size: 11px;
  color: #88ccff;
  padding: 2px 6px;
  background: rgba(136, 204, 255, 0.15);
  border-radius: 3px;
}

.edit-bond-btn {
  padding: 2px 8px;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 3px;
  color: #fff;
  font-size: 11px;
  cursor: pointer;
  transition: background 0.2s;
}

.edit-bond-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}
</style>
