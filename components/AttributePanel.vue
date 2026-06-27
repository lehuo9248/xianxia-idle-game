<template>
  <div class="attribute-panel">
    <div class="panel-title">人物属性</div>

    <!-- 战斗属性 -->
    <div class="section-title">战斗属性</div>
    <div class="attr-list">
      <div class="attr-row">
        <span class="attr-icon">⚔️</span>
        <span class="attr-name">攻击</span>
        <span class="attr-value">{{ state.stats.attack }}</span>
        <span class="attr-divider"></span>
        <span class="attr-icon">🛡️</span>
        <span class="attr-name">防御</span>
        <span class="attr-value">{{ state.stats.defense }}</span>
      </div>
      <div class="attr-row">
        <span class="attr-icon">❤️</span>
        <span class="attr-name">血量</span>
        <span class="attr-value">{{ state.stats.hp }}</span>
        <span class="attr-divider"></span>
        <span class="attr-icon">💨</span>
        <span class="attr-name">速度</span>
        <span class="attr-value">{{ state.stats.speed }}</span>
      </div>
      <div class="attr-row">
        <span class="attr-icon">💥</span>
        <span class="attr-name">暴击</span>
        <span class="attr-value">{{ (state.stats.critRate * 100).toFixed(0) }}%</span>
        <span class="attr-divider"></span>
        <span class="attr-icon">💥</span>
        <span class="attr-name">暴伤</span>
        <span class="attr-value">{{ state.stats.critDamage.toFixed(1) }}x</span>
      </div>
      <div class="attr-row">
        <span class="attr-icon">💨</span>
        <span class="attr-name">闪避</span>
        <span class="attr-value">{{ (state.stats.dodgeRate * 100).toFixed(0) }}%</span>
        <span class="attr-divider"></span>
        <span class="attr-icon">⚔️</span>
        <span class="attr-name">真伤</span>
        <span class="attr-value">{{ state.stats.trueDamage }}</span>
      </div>
      <div class="attr-row">
        <span class="attr-icon">🛡️</span>
        <span class="attr-name">真防</span>
        <span class="attr-value">{{ state.stats.trueDefense }}</span>
      </div>
    </div>

    <!-- 修炼属性 -->
    <div class="section-title">修炼属性</div>
    <div class="attr-list">
      <div class="attr-row">
        <span class="attr-icon">🌀</span>
        <span class="attr-name">修炼速度</span>
        <span class="attr-value highlight">+{{ (state.stats.cultivationSpeed * 100).toFixed(0) }}%</span>
        <span class="attr-icon">✨</span>
        <span class="attr-name">突破概率</span>
        <span class="attr-value highlight">+{{ (state.stats.breakthroughBonus * 100).toFixed(0) }}%</span>
      </div>
      <div class="attr-row">
        <span class="attr-icon">💰</span>
        <span class="attr-name">资源产出</span>
        <span class="attr-value highlight">+{{ (state.stats.resourceBonus * 100).toFixed(0) }}%</span>
        <span class="attr-icon">📖</span>
        <span class="attr-name">悟性</span>
        <span class="attr-value">{{ state.stats.comprehension }}</span>
      </div>
      <div class="attr-row">
        <span class="attr-icon">👁️</span>
        <span class="attr-name">神识</span>
        <span class="attr-value">{{ state.stats.spiritSense }}</span>
      </div>
    </div>

    <!-- 特殊属性 -->
    <div class="section-title">特殊属性</div>
    <div class="attr-list">
      <div class="attr-row">
        <span class="attr-icon">🍀</span>
        <span class="attr-name">幸运</span>
        <span class="attr-value">{{ state.stats.luck }}</span>
        <span class="attr-icon">💋</span>
        <span class="attr-name">魅力</span>
        <span class="attr-value">{{ state.stats.charm }}</span>
      </div>
      <div class="attr-row">
        <span class="attr-icon">👑</span>
        <span class="attr-name">声望</span>
        <span class="attr-value">{{ state.stats.reputation }}</span>
        <span class="attr-icon">⏳</span>
        <span class="attr-name">寿命</span>
        <span class="attr-value">{{ state.stats.lifespan }}</span>
      </div>
      <div class="attr-row">
        <span class="attr-icon">☠️</span>
        <span class="attr-name">丹毒</span>
        <span class="attr-value" :class="{ danger: state.stats.pillPoison > 50 }">{{ state.stats.pillPoison }}</span>
      </div>
    </div>

    <!-- 六系法抗 -->
    <div class="section-title">六系法抗</div>
    <div class="attr-list">
      <div class="attr-row" v-for="(items, index) in resistanceRows" :key="index">
        <template v-for="(item, i) in items" :key="i">
          <span class="attr-icon" :style="{ color: item.color }">{{ item.icon }}</span>
          <span class="attr-name">{{ item.shortName }}</span>
          <span class="attr-value">{{ (state.stats.resistance[item.key] * 100).toFixed(0) }}%</span>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { state } from '../game/state.js'

const resistanceItems = [
  { key: 'metal', name: '金系法抗', shortName: '金抗', icon: '⚔️', color: '#ffd54f' },
  { key: 'wood', name: '木系法抗', shortName: '木抗', icon: '🌿', color: '#66bb6a' },
  { key: 'water', name: '水系法抗', shortName: '水抗', icon: '💧', color: '#4fc3f7' },
  { key: 'fire', name: '火系法抗', shortName: '火抗', icon: '🔥', color: '#ef5350' },
  { key: 'earth', name: '土系法抗', shortName: '土抗', icon: '🏔️', color: '#8d6e63' },
  { key: 'thunder', name: '雷系法抗', shortName: '雷抗', icon: '⚡', color: '#ce93d8' },
]

// 每行2个
const resistanceRows = computed(() => {
  const rows = []
  for (let i = 0; i < resistanceItems.length; i += 2) {
    rows.push(resistanceItems.slice(i, i + 2))
  }
  return rows
})
</script>

<style scoped>
.attribute-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.panel-title {
  font-size: 18px;
  font-weight: bold;
  color: var(--primary);
  letter-spacing: 2px;
  text-align: center;
}

.section-title {
  font-size: 13px;
  color: var(--primary);
  letter-spacing: 1px;
  padding-bottom: 4px;
  border-bottom: 1px solid var(--border-ink);
}

.attr-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.attr-row {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 8px;
  padding: 8px 10px;
}

.attr-icon {
  font-size: 14px;
  width: 20px;
  text-align: center;
  flex-shrink: 0;
}

.attr-name {
  font-size: 12px;
  color: var(--text-dim);
  min-width: 45px;
  flex-shrink: 0;
}

.attr-value {
  font-size: 14px;
  font-weight: bold;
  color: var(--text-ink);
  min-width: 50px;
  flex-shrink: 0;
}

.attr-value.highlight {
  color: var(--jade);
}

.attr-value.danger {
  color: var(--danger);
}

.attr-divider {
  width: 1px;
  height: 20px;
  background: var(--border-ink);
  margin: 0 6px;
  flex-shrink: 0;
}
</style>
