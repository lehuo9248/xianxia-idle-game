<script setup>
import { onMounted, onUnmounted } from 'vue'
import { initGame, saveGame } from './game/state.js'
import { startTick, stopTick } from './game/tick.js'
import MainPage from './pages/index/index.vue'

onMounted(() => {
  initGame()
  startTick()
  window.addEventListener('beforeunload', handleBeforeUnload)
})

onUnmounted(() => {
  stopTick()
  saveGame()
  window.removeEventListener('beforeunload', handleBeforeUnload)
})

function handleBeforeUnload() {
  saveGame()
}
</script>

<template>
  <div class="game-app">
    <MainPage />
  </div>
</template>

<style>
@import './uni.css';

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: #0a0a12;
  color: #e0d5c0;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
  min-height: 100vh;
  overflow-x: hidden;
}

.game-app {
  min-height: 100vh;
}
</style>
