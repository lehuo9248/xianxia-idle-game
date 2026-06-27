<template>
  <div class="resource-section">
    <!-- 资源栏 -->
    <div class="resource-bar">
      <div class="resource-item">
        <span class="resource-icon">💎</span>
        <span class="resource-label">灵石</span>
        <span class="resource-value">{{ formatNumber(state.spiritStones) }}</span>
        <span class="resource-rate">+{{ stoneRate }}/秒</span>
      </div>
      <div class="resource-divider"></div>
      <div class="resource-item">
        <span class="resource-icon">🌿</span>
        <span class="resource-label">药草</span>
        <span class="resource-value">{{ state.herbs || 0 }}</span>
        <span class="resource-rate" v-if="herbRate > 0">+{{ herbRate }}/秒</span>
      </div>
      <div class="resource-divider"></div>
      <div class="resource-item">
        <span class="resource-icon">🧪</span>
        <span class="resource-label">材料</span>
        <span class="resource-value">{{ state.materials }}</span>
        <span class="resource-rate" v-if="matRate > 0">+{{ matRate }}/秒</span>
      </div>
      <div class="resource-divider"></div>
      <div class="resource-item">
        <span class="resource-icon">💧</span>
        <span class="resource-label">灵液</span>
        <span class="resource-value">{{ formatNumber(state.spiritLiquid || 0) }}</span>
        <span class="resource-rate">+{{ liquidRate }}/秒</span>
      </div>
    </div>

    <!-- 信息栏 -->
    <div class="info-bar">
      <span class="info-item">📅 第{{ gameYear }}年</span>
      <span class="info-divider"></span>
      <span class="info-item">🧘 {{ realmName }}</span>
      <span class="info-divider"></span>
      <span class="info-item">💪 {{ bodyName }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { state, getCurrentSpeed, getAllBonuses, getGameYear, formatNumber } from '../game/state.js'
import { REALMS } from '../game/realms.js'
import { BODY_REALMS } from '../game/bodyCultivation.js'
import { getBuildingOutput } from '../game/cave.js'

const gameYear = computed(() => getGameYear())

const realmName = computed(() => {
  const realm = REALMS[state.realmIndex]
  if (!realm) return '未知'
  return `${realm.name}·${realm.subLevels[state.subLevelIndex] || ''}`
})

const bodyName = computed(() => {
  if (!state.bodyLevel || state.bodyLevel <= 0) return '未修炼'
  const body = BODY_REALMS[state.bodyLevel - 1]
  return body ? body.name : '未知'
})

// 灵石获取速率
const stoneRate = computed(() => {
  const speed = getCurrentSpeed()
  const bonuses = getAllBonuses()
  const resourceMult = 1 + bonuses.resourceBonus
  return Math.max(1, Math.floor(speed * 0.1 * resourceMult))
})

// 药草获取速率（金丹期开始）
const herbRate = computed(() => {
  if (state.realmIndex < 2) return 0
  const bonuses = getAllBonuses()
  const resourceMult = 1 + bonuses.resourceBonus
  return Math.max(1, Math.floor(state.realmIndex * 0.3 * resourceMult))
})

// 材料获取速率（筑基期开始）
const matRate = computed(() => {
  if (state.realmIndex < 1) return 0
  const bonuses = getAllBonuses()
  const resourceMult = 1 + bonuses.resourceBonus
  return Math.floor(state.realmIndex * 0.5 * resourceMult)
})

// 灵液获取速率
const liquidRate = computed(() => {
  const base = state.realmIndex >= 1 ? Math.max(1, Math.floor(state.realmIndex * 0.5)) : 0
  const caveBonus = getBuildingOutput('meat', state.caveBuildings?.meat || 0)
  return base + caveBonus
})
</script>

<style scoped>
.resource-section {
  margin: 6px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.resource-bar {
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 8px 12px;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 8px;
}

.resource-item {
  display: flex;
  align-items: center;
  gap: 3px;
  flex: 1;
  justify-content: center;
}

.resource-divider {
  width: 1px;
  height: 32px;
  background: var(--border-ink);
  flex-shrink: 0;
}

.resource-icon {
  font-size: 14px;
  flex-shrink: 0;
}

.resource-label {
  font-size: 9px;
  color: var(--text-dim);
  flex-shrink: 0;
}

.resource-value {
  font-size: 13px;
  font-weight: bold;
  color: var(--primary);
}

.resource-rate {
  font-size: 9px;
  color: var(--jade);
}

/* 信息栏 */
.info-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 6px 12px;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 8px;
}

.info-item {
  font-size: 12px;
  color: var(--text-ink);
}

.info-divider {
  width: 1px;
  height: 14px;
  background: var(--border-ink);
  flex-shrink: 0;
}
</style>
