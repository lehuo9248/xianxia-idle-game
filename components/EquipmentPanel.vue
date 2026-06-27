<template>
  <div class="equip-panel">
    <div class="panel-title">装备</div>

    <!-- 战斗属性 -->
    <div class="section-title">战斗属性</div>
    <div class="stat-list">
      <div class="stat-row">
        <span class="stat-icon">⚔️</span>
        <span class="stat-name">攻击</span>
        <span class="stat-value">{{ state.stats.attack }}</span>
        <span class="stat-divider"></span>
        <span class="stat-icon">🛡️</span>
        <span class="stat-name">防御</span>
        <span class="stat-value">{{ state.stats.defense }}</span>
      </div>
      <div class="stat-row">
        <span class="stat-icon">❤️</span>
        <span class="stat-name">血量</span>
        <span class="stat-value">{{ state.stats.hp }}</span>
        <span class="stat-divider"></span>
        <span class="stat-icon">💨</span>
        <span class="stat-name">速度</span>
        <span class="stat-value">{{ state.stats.speed }}</span>
      </div>
      <div class="stat-row">
        <span class="stat-icon">💥</span>
        <span class="stat-name">暴击</span>
        <span class="stat-value">{{ (state.stats.critRate * 100).toFixed(0) }}%</span>
        <span class="stat-divider"></span>
        <span class="stat-icon">💥</span>
        <span class="stat-name">暴伤</span>
        <span class="stat-value">{{ state.stats.critDamage.toFixed(1) }}x</span>
      </div>
      <div class="stat-row">
        <span class="stat-icon">💨</span>
        <span class="stat-name">闪避</span>
        <span class="stat-value">{{ (state.stats.dodgeRate * 100).toFixed(0) }}%</span>
        <span class="stat-divider"></span>
        <span class="stat-icon">⚔️</span>
        <span class="stat-name">真伤</span>
        <span class="stat-value">{{ state.stats.trueDamage }}</span>
      </div>
      <div class="stat-row">
        <span class="stat-icon">🛡️</span>
        <span class="stat-name">真防</span>
        <span class="stat-value">{{ state.stats.trueDefense }}</span>
      </div>
    </div>

    <!-- 穿戴法宝 -->
    <div class="section-title">穿戴法宝</div>
    <div class="equip-grid">
      <div
        v-for="slot in equipSlots"
        :key="slot.id"
        class="equip-cell"
        :class="{ equipped: state.equipment[slot.id] }"
        @click="onSlotClick(slot.id)"
      >
        <span class="cell-icon">{{ slot.icon }}</span>
        <span v-if="state.equipment[slot.id]" class="cell-name" :style="{ color: getQualityColor(state.equipment[slot.id].quality) }">
          {{ getTemplateName(state.equipment[slot.id].templateId) }}
        </span>
        <span v-else class="cell-empty">{{ slot.name }}</span>
      </div>
    </div>

    <!-- 可穿戴装备 -->
    <div class="section-title">可穿戴装备</div>
    <div class="equip-list">
      <div
        v-for="equip in availableEquips"
        :key="equip.id"
        class="equip-card"
        @click="onEquip(equip)"
      >
        <div class="equip-row">
          <span class="equip-icon">{{ getSlotIcon(equip.slot) }}</span>
          <span class="equip-name">{{ equip.name }}</span>
          <span class="equip-tier">{{ equip.tier }}品</span>
          <span class="equip-stat">{{ equip.mainStat === 'attack' ? '⚔️' : '🛡️' }} +{{ equip.baseStat }}</span>
        </div>
      </div>
    </div>

    <!-- 战斗法宝 -->
    <div class="section-title">战斗法宝 ({{ state.combatEquips.length }})</div>
    <div v-if="state.combatEquips.length" class="combat-list">
      <div v-for="(equip, i) in state.combatEquips" :key="i" class="combat-item">
        <span class="combat-name" :style="{ color: getQualityColor(equip.quality) }">{{ getCombatName(equip.id) }}</span>
        <span class="combat-quality">{{ getQualityName(equip.quality) }}</span>
      </div>
    </div>
    <div class="section-title">购买战斗法宝</div>
    <div class="equip-list">
      <div
        v-for="equip in availableCombatEquips"
        :key="equip.id"
        class="equip-card"
        @click="onBuyCombat(equip)"
      >
        <div class="equip-row">
          <span class="equip-name">{{ equip.name }}</span>
          <span class="equip-tier">{{ equip.tier }}品</span>
          <span class="equip-stat">伤害{{ equip.damage }}</span>
          <span class="equip-cost">💎 {{ formatNumber(equip.cost) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { state, equipItem, unequipItem, addCombatEquip, formatNumber } from '../game/state.js'
import { EQUIP_SLOTS, EQUIP_TEMPLATES, COMBAT_EQUIPS, QUALITIES, getAvailableEquips, getAvailableCombatEquips } from '../game/equipment.js'

const equipSlots = EQUIP_SLOTS
const availableEquips = computed(() => getAvailableEquips(state.realmIndex))
const availableCombatEquips = computed(() => getAvailableCombatEquips(state.realmIndex))

function getTemplateName(id) { return EQUIP_TEMPLATES.find(t => t.id === id)?.name || '' }
function getSlotIcon(slot) { return EQUIP_SLOTS.find(s => s.id === slot)?.icon || '' }
function getQualityColor(q) { return QUALITIES.find(x => x.id === q)?.color || '#8a8a9a' }
function getQualityName(q) { return QUALITIES.find(x => x.id === q)?.name || '' }
function getCombatName(id) { return COMBAT_EQUIPS.find(e => e.id === id)?.name || '' }

function onSlotClick(slotId) {
  if (state.equipment[slotId]) unequipItem(slotId)
}

function onEquip(equip) {
  const quality = randomQualitySimple()
  equipItem(equip.id, quality)
}

function onBuyCombat(equip) {
  addCombatEquip(equip.id)
}

function randomQualitySimple() {
  const roll = Math.random() * 100
  if (roll < 40) return 'common'
  if (roll < 70) return 'fine'
  if (roll < 90) return 'rare'
  if (roll < 98) return 'epic'
  return 'legendary'
}
</script>

<style scoped>
.equip-panel {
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

/* 战斗属性 */
.stat-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.stat-row {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 8px;
  padding: 8px 10px;
}

.stat-icon {
  font-size: 14px;
  width: 20px;
  text-align: center;
  flex-shrink: 0;
}

.stat-name {
  font-size: 12px;
  color: var(--text-dim);
  min-width: 40px;
  flex-shrink: 0;
}

.stat-value {
  font-size: 14px;
  font-weight: bold;
  color: var(--text-ink);
  min-width: 45px;
  flex-shrink: 0;
}

.stat-divider {
  width: 1px;
  height: 20px;
  background: var(--border-ink);
  margin: 0 6px;
  flex-shrink: 0;
}

/* 穿戴法宝 */
.equip-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
  gap: 6px;
}

.equip-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 10px 4px;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  min-height: 60px;
}

.equip-cell.equipped {
  border-color: var(--primary);
}

.equip-cell:active {
  background: var(--bg-card-hover);
}

.cell-icon {
  font-size: 20px;
  margin-bottom: 4px;
}

.cell-name {
  font-size: 11px;
  font-weight: bold;
  text-align: center;
  line-height: 1.2;
}

.cell-empty {
  font-size: 10px;
  color: var(--text-dim);
  text-align: center;
}

/* 装备列表 */
.equip-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.equip-card {
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 8px;
  padding: 10px;
  cursor: pointer;
  transition: all 0.2s;
}

.equip-card:active {
  border-color: var(--primary);
}

.equip-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.equip-icon {
  font-size: 14px;
  flex-shrink: 0;
}

.equip-name {
  font-size: 13px;
  font-weight: bold;
  color: var(--text-ink);
  flex: 1;
}

.equip-tier {
  font-size: 10px;
  color: var(--text-dim);
  flex-shrink: 0;
}

.equip-stat {
  font-size: 11px;
  color: var(--jade);
  flex-shrink: 0;
}

.equip-cost {
  font-size: 11px;
  color: var(--gold);
  flex-shrink: 0;
}

/* 战斗法宝 */
.combat-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.combat-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 6px;
  padding: 8px 10px;
}

.combat-name {
  font-size: 13px;
  font-weight: bold;
}

.combat-quality {
  font-size: 10px;
  color: var(--text-dim);
}
</style>
