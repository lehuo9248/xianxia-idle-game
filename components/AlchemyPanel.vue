<template>
  <div class="alchemy-panel">
    <!-- 炼丹等级 -->
    <div class="level-card">
      <div class="level-label">炼丹等级</div>
      <div class="level-value">Lv.{{ state.alchemyLevel }}</div>
      <div class="level-exp">
        经验：{{ state.alchemyExp }} / {{ state.alchemyLevel * 50 }}
      </div>
    </div>

    <!-- 炼丹队列 -->
    <div v-if="state.alchemyQueue" class="queue-card">
      <div class="queue-title">正在炼制...</div>
      <div class="queue-name">{{ state.alchemyQueue.name }}</div>
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: queueProgress + '%' }"></div>
      </div>
      <div class="queue-time">剩余 {{ queueTimeLeft }} 秒</div>
    </div>

    <!-- 配方列表 -->
    <div class="recipe-list">
      <div class="section-title">可炼制丹药</div>
      <div
        v-for="recipe in availableRecipes"
        :key="recipe.id"
        class="recipe-card"
        :class="{ disabled: !canCraft(recipe) || state.alchemyQueue }"
        @click="onCraft(recipe)"
      >
        <div class="recipe-header">
          <span class="recipe-name">{{ recipe.name }}</span>
          <span class="recipe-level">Lv.{{ recipe.minLevel }}+</span>
        </div>
        <div class="recipe-desc">{{ recipe.desc }}</div>
        <div class="recipe-cost">
          <span class="cost-item">🧪 {{ recipe.materialCost }}</span>
          <span class="cost-item">💎 {{ recipe.stoneCost }}</span>
          <span class="cost-item">⏱️ {{ recipe.duration / 1000 }}秒</span>
        </div>
        <div class="recipe-output">产出：{{ recipe.pillCount }} 颗丹药</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { state, formatNumber } from '../game/state.js'
import { getAvailableRecipes } from '../game/formulas.js'

const availableRecipes = computed(() => {
  return getAvailableRecipes(state.alchemyLevel)
})

const queueProgress = computed(() => {
  if (!state.alchemyQueue) return 0
  const elapsed = Date.now() - state.alchemyQueue.startTime
  return Math.min((elapsed / state.alchemyQueue.duration) * 100, 100).toFixed(1)
})

const queueTimeLeft = computed(() => {
  if (!state.alchemyQueue) return 0
  const elapsed = Date.now() - state.alchemyQueue.startTime
  const remaining = Math.max(0, state.alchemyQueue.duration - elapsed)
  return Math.ceil(remaining / 1000)
})

function canCraft(recipe) {
  return state.materials >= recipe.materialCost && state.spiritStones >= recipe.stoneCost
}

function onCraft(recipe) {
  if (!canCraft(recipe) || state.alchemyQueue) return

  state.materials -= recipe.materialCost
  state.spiritStones -= recipe.stoneCost
  state.alchemyQueue = {
    id: recipe.id,
    name: recipe.name,
    startTime: Date.now(),
    duration: recipe.duration,
    pillCount: recipe.pillCount,
    expGain: recipe.expGain,
  }
}
</script>

<style scoped>
.alchemy-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.level-card {
  background: linear-gradient(135deg, #2d1b4e, #1a1a3e);
  border: 1px solid #ab47bc;
  border-radius: 12px;
  padding: 16px;
  text-align: center;
}

.level-label {
  display: block;
  font-size: 12px;
  color: #8a8a9a;
}

.level-value {
  display: block;
  font-size: 28px;
  font-weight: bold;
  color: #ce93d8;
  margin: 4px 0;
}

.level-exp {
  display: block;
  font-size: 11px;
  color: #8a8a9a;
}

.queue-card {
  background: #1a1a2e;
  border: 1px solid #66bb6a;
  border-radius: 10px;
  padding: 14px;
  text-align: center;
}

.queue-title {
  display: block;
  font-size: 12px;
  color: #66bb6a;
  margin-bottom: 4px;
}

.queue-name {
  display: block;
  font-size: 16px;
  font-weight: bold;
  color: #e0d5c0;
  margin-bottom: 8px;
}

.progress-bar {
  height: 10px;
  background: #0a0a12;
  border-radius: 5px;
  overflow: hidden;
  border: 1px solid #2a2a4a;
  margin-bottom: 6px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #66bb6a, #a5d6a7);
  border-radius: 5px;
  transition: width 0.5s ease;
}

.queue-time {
  display: block;
  font-size: 11px;
  color: #8a8a9a;
}

.section-title {
  display: block;
  font-size: 14px;
  color: #ffd54f;
  margin-bottom: 8px;
  padding-left: 4px;
}

.recipe-card {
  background: #1a1a2e;
  border: 1px solid #2a2a4a;
  border-radius: 10px;
  padding: 12px;
  margin-bottom: 8px;
  transition: all 0.2s;
  cursor: pointer;
}

.recipe-card.disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.recipe-card:not(.disabled):active {
  border-color: #ab47bc;
  background: #252540;
}

.recipe-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.recipe-name {
  font-size: 15px;
  font-weight: bold;
  color: #e0d5c0;
}

.recipe-level {
  font-size: 11px;
  color: #ce93d8;
}

.recipe-desc {
  display: block;
  font-size: 12px;
  color: #8a8a9a;
  margin-bottom: 8px;
}

.recipe-cost {
  display: flex;
  gap: 12px;
  margin-bottom: 4px;
}

.cost-item {
  font-size: 12px;
  color: #e0d5c0;
}

.recipe-output {
  display: block;
  font-size: 12px;
  color: #66bb6a;
}
</style>
