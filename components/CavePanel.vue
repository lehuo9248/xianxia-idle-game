<template>
  <div class="cave-panel">
    <div class="panel-title">洞府</div>
    <div class="panel-subtitle">升级建筑获取资源</div>

    <div class="resource-bar">
      <span>🧪 灵液：{{ formatNumber(state.spiritLiquid) }}</span>
      <span>🧪 材料：{{ formatNumber(state.materials) }}</span>
    </div>

    <div
      v-for="building in buildings"
      :key="building.id"
      class="building-row"
    >
      <span class="building-icon">{{ building.icon }}</span>
      <span class="building-name">{{ building.name }}</span>
      <span class="building-level">Lv.{{ state.caveBuildings[building.id] || 0 }}/{{ building.maxLevel }}</span>
      <span class="building-output">{{ getOutputText(building) }}</span>
      <div
        class="upgrade-btn"
        :class="{ disabled: !canUpgrade(building) }"
        @click="onUpgrade(building.id)"
      >
        💎 {{ formatNumber(getCost(building.id)) }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { CAVE_BUILDINGS, getBuildingUpgradeCost, getBuildingOutput } from '../game/cave.js'
import { state, upgradeCaveBuilding, formatNumber } from '../game/state.js'

const buildings = CAVE_BUILDINGS

function getCost(id) {
  return getBuildingUpgradeCost(id, state.caveBuildings[id] || 0)
}

function canUpgrade(building) {
  const level = state.caveBuildings[building.id] || 0
  if (level >= building.maxLevel) return false
  return state.spiritStones >= getBuildingUpgradeCost(building.id, level)
}

function onUpgrade(id) {
  upgradeCaveBuilding(id)
}

function getOutputText(building) {
  const level = state.caveBuildings[building.id] || 0
  if (level <= 0) return '未建造'
  const output = getBuildingOutput(building.id, level)
  if (building.id === 'spirit') return `修炼速度 +${(output * 100).toFixed(0)}%`
  return `${output}/秒`
}
</script>

<style scoped>
.cave-panel { display: flex; flex-direction: column; gap: 10px; }
.panel-title { font-size: 18px; font-weight: bold; color: var(--primary); }
.panel-subtitle { font-size: 12px; color: var(--text-dim); }
.resource-bar { display: flex; gap: 16px; font-size: 13px; color: var(--text-ink); background: var(--bg-card); padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border-ink); }
.building-row {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 8px;
  padding: 10px;
}

.building-icon { font-size: 18px; flex-shrink: 0; }
.building-name { font-size: 13px; font-weight: bold; color: var(--text-ink); flex: 1; }
.building-level { font-size: 11px; color: var(--text-dim); flex-shrink: 0; }
.building-output { font-size: 11px; color: var(--jade); flex-shrink: 0; min-width: 60px; text-align: right; }
.upgrade-btn {
  padding: 5px 10px;
  border-radius: 6px;
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  color: var(--bg-ink);
  font-size: 11px;
  font-weight: bold;
  cursor: pointer;
  flex-shrink: 0;
}
.upgrade-btn.disabled { background: var(--bg-ink-light); color: var(--text-dim); cursor: not-allowed; }
</style>
