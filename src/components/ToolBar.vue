<template>
  <div class="toolbar">
    <div class="tool-group">
      <h4>显示模式</h4>
      <div class="btn-group">
        <button 
          v-for="mode in displayModes" 
          :key="mode.value"
          :class="['mode-btn', { active: currentMode === mode.value }]"
          @click="$emit('changeMode', mode.value)"
          :title="mode.label"
        >
          {{ mode.label }}
        </button>
      </div>
    </div>

    <div class="tool-group" v-if="selectedCount >= 2">
      <h4>旋转选中原子</h4>
      <div class="rotation-controls">
        <div class="rotation-axis">
          <span class="axis-label">X轴:</span>
          <button class="rotate-btn" @click="$emit('rotate', 'x', -15)" title="绕X轴逆时针旋转">↶</button>
          <button class="rotate-btn" @click="$emit('rotate', 'x', 15)" title="绕X轴顺时针旋转">↷</button>
        </div>
        <div class="rotation-axis">
          <span class="axis-label">Y轴:</span>
          <button class="rotate-btn" @click="$emit('rotate', 'y', -15)" title="绕Y轴逆时针旋转">↶</button>
          <button class="rotate-btn" @click="$emit('rotate', 'y', 15)" title="绕Y轴顺时针旋转">↷</button>
        </div>
        <div class="rotation-axis">
          <span class="axis-label">Z轴:</span>
          <button class="rotate-btn" @click="$emit('rotate', 'z', -15)" title="绕Z轴逆时针旋转">↶</button>
          <button class="rotate-btn" @click="$emit('rotate', 'z', 15)" title="绕Z轴顺时针旋转">↷</button>
        </div>
      </div>
    </div>

    <div class="tool-group">
      <h4>测量工具</h4>
      <div class="btn-group">
        <button 
          class="tool-btn"
          :disabled="selectedCount < 2"
          @click="$emit('measureDistance')"
          title="测量距离"
        >
          📏 距离
        </button>
        <button 
          class="tool-btn"
          :disabled="selectedCount < 3"
          @click="$emit('measureAngle')"
          title="测量角度"
        >
          📐 角度
        </button>
        <button 
          class="tool-btn"
          @click="$emit('clearMeasurements')"
          title="清除测量"
        >
          ✖ 清除
        </button>
      </div>
    </div>

    <div class="tool-group">
      <h4>编辑操作</h4>
      <div class="btn-group">
        <button 
          class="tool-btn danger"
          :disabled="selectedCount === 0"
          @click="$emit('deleteSelected')"
          title="删除选中"
        >
          🗑 删除
        </button>
        <button 
          class="tool-btn"
          @click="$emit('clearAll')"
          title="清空场景"
        >
          🔄 清空
        </button>
      </div>
    </div>

    <div class="tool-group">
      <h4>导入导出</h4>
      <div class="btn-group">
        <button class="tool-btn" @click="$emit('exportJSON')" title="导出JSON">
          📤 JSON
        </button>
        <button class="tool-btn" @click="triggerImport" title="导入JSON">
          📥 JSON
        </button>
        <button class="tool-btn" @click="$emit('exportPNG')" title="截图">
          📷 截图
        </button>
      </div>
      <input 
        ref="fileInput" 
        type="file" 
        accept=".json" 
        style="display: none" 
        @change="handleImport"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { DisplayMode } from '../types'

defineProps<{
  currentMode: DisplayMode
  selectedCount: number
}>()

const emit = defineEmits<{
  (e: 'changeMode', mode: DisplayMode): void
  (e: 'rotate', axis: 'x' | 'y' | 'z', angle: number): void
  (e: 'measureDistance'): void
  (e: 'measureAngle'): void
  (e: 'clearMeasurements'): void
  (e: 'deleteSelected'): void
  (e: 'clearAll'): void
  (e: 'exportJSON'): void
  (e: 'importJSON', data: string): void
  (e: 'exportPNG'): void
}>()

const fileInput = ref<HTMLInputElement | null>(null)

const displayModes: Array<{ value: DisplayMode; label: string }> = [
  { value: 'ball-stick', label: '球棍' },
  { value: 'space-filling', label: '填充' },
  { value: 'wireframe', label: '线框' }
]

const triggerImport = () => {
  fileInput.value?.click()
}

const handleImport = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      emit('importJSON', content)
    }
    reader.readAsText(file)
  }
  target.value = ''
}
</script>

<style scoped>
.toolbar {
  background: rgba(30, 30, 40, 0.95);
  border-radius: 8px;
  padding: 16px;
  color: #fff;
  backdrop-filter: blur(10px);
}

h4 {
  margin: 0 0 8px 0;
  font-size: 11px;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.tool-group {
  margin-bottom: 16px;
}

.tool-group:last-child {
  margin-bottom: 0;
}

.btn-group {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.mode-btn, .tool-btn {
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 4px;
  color: #fff;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}

.mode-btn:hover, .tool-btn:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(136, 204, 255, 0.5);
}

.mode-btn.active {
  background: rgba(136, 204, 255, 0.2);
  border-color: #88ccff;
  color: #88ccff;
}

.tool-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.tool-btn.danger:hover:not(:disabled) {
  background: rgba(255, 100, 100, 0.2);
  border-color: rgba(255, 100, 100, 0.5);
}

.rotation-controls {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rotation-axis {
  display: flex;
  align-items: center;
  gap: 8px;
}

.axis-label {
  font-size: 12px;
  color: #aaa;
  width: 36px;
}

.rotate-btn {
  width: 32px;
  height: 28px;
  padding: 0;
  background: rgba(136, 204, 255, 0.1);
  border: 1px solid rgba(136, 204, 255, 0.3);
  border-radius: 4px;
  color: #88ccff;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.rotate-btn:hover {
  background: rgba(136, 204, 255, 0.2);
  border-color: #88ccff;
  transform: scale(1.05);
}

.rotate-btn:active {
  transform: scale(0.95);
}
</style>
