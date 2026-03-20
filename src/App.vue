<script setup lang="ts">
import ThreeScene from './components/ThreeScene.vue'
</script>

<template>
  <div class="app">
    <h1>Three.js + Vue3 + TypeScript</h1>
    <ThreeScene />
  </div>
</template>

<style scoped>
.app {
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #1a1a1a;
  color: #fff;
}

h1 {
  margin: 20px 0;
  font-size: 24px;
}
</style>
