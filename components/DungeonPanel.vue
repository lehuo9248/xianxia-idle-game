<template>
  <div class="dungeon-panel">
    <!-- 当前探索状态 -->
    <div v-if="state.dungeonActive" class="active-card">
      <div class="active-title">正在探索：{{ currentDungeon.name }}</div>
      <div class="active-desc">{{ currentDungeon.desc }}</div>
      <div class="active-info">
        <div class="info-item">每10秒获得 {{ currentDungeon.matPerTick * 2 }} 材料</div>
        <div class="info-item">每秒消耗 💎 {{ currentDungeon.stoneCost }} 灵石</div>
      </div>
      <div class="stop-btn" @click="stopDungeon">
        <span>停止探索</span>
      </div>
    </div>

    <!-- 秘境列表 -->
    <div class="dungeon-list">
      <div class="section-title">可探索秘境</div>
      <div
        v-for="dungeon in availableDungeons"
        :key="dungeon.id"
        class="dungeon-card"
        :class="{ disabled: !canExplore(dungeon), active: state.dungeonActive && currentDungeonId === dungeon.id }"
        @click="onExplore(dungeon)"
      >
        <div class="dungeon-header">
          <span class="dungeon-name">{{ dungeon.name }}</span>
          <span class="dungeon-cost">💎 {{ dungeon.stoneCost }}/秒</span>
        </div>
        <div class="dungeon-desc">{{ dungeon.desc }}</div>
        <div class="dungeon-output">产出：每10秒 {{ dungeon.matPerTick * 2 }} 材料</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { state } from '../game/state.js'
import { getAvailableDungeons } from '../game/formulas.js'

const availableDungeons = computed(() => {
  return getAvailableDungeons(state.realmIndex)
})

const currentDungeon = computed(() => {
  if (!state.dungeonActive) return null
  return availableDungeons.value.find(d => d.id === state.dungeonLevel) || availableDungeons.value[0]
})

const currentDungeonId = computed(() => {
  return currentDungeon.value?.id
})

function canExplore(dungeon) {
  if (state.dungeonActive) return false
  return state.spiritStones >= dungeon.stoneCost * 10
}

function onExplore(dungeon) {
  if (!canExplore(dungeon)) return
  state.dungeonLevel = dungeon.id
  state.dungeonActive = true
  state.dungeonProgress = 0
}

function stopDungeon() {
  state.dungeonActive = false
}
</script>

<style scoped>
.dungeon-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.active-card {
  background: linear-gradient(135deg, #1b3a2e, #1a2a1e);
  border: 1px solid #66bb6a;
  border-radius: 12px;
  padding: 16px;
}

.active-title {
  display: block;
  font-size: 16px;
  font-weight: bold;
  color: #a5d6a7;
  margin-bottom: 4px;
}

.active-desc {
  display: block;
  font-size: 12px;
  color: #8a8a9a;
  margin-bottom: 8px;
}

.active-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 12px;
}

.info-item {
  font-size: 12px;
  color: #e0d5c0;
}

.stop-btn {
  background: #ef5350;
  color: #fff;
  padding: 8px 20px;
  border-radius: 8px;
  font-size: 13px;
  text-align: center;
  display: inline-block;
  cursor: pointer;
}

.section-title {
  display: block;
  font-size: 14px;
  color: #ffd54f;
  margin-bottom: 8px;
  padding-left: 4px;
}

.dungeon-card {
  background: #1a1a2e;
  border: 1px solid #2a2a4a;
  border-radius: 10px;
  padding: 12px;
  margin-bottom: 8px;
  transition: all 0.2s;
  cursor: pointer;
}

.dungeon-card.disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.dungeon-card.active {
  border-color: #66bb6a;
  background: #1b2a1e;
}

.dungeon-card:not(.disabled):active {
  border-color: #4fc3f7;
  background: #252540;
}

.dungeon-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.dungeon-name {
  font-size: 15px;
  font-weight: bold;
  color: #e0d5c0;
}

.dungeon-cost {
  font-size: 12px;
  color: #ffd54f;
}

.dungeon-desc {
  display: block;
  font-size: 12px;
  color: #8a8a9a;
  margin-bottom: 6px;
}

.dungeon-output {
  display: block;
  font-size: 12px;
  color: #80cbc4;
}
</style>
