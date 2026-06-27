<template>
  <div class="technique-panel">
    <!-- 子Tab切换 -->
    <div class="sub-tabs">
      <div class="sub-tab" :class="{ active: subTab === 'learned' }" @click="subTab = 'learned'">
        已学功法 ({{ learnedCount }})
      </div>
      <div class="sub-tab" :class="{ active: subTab === 'shop' }" @click="subTab = 'shop'">
        功法商店
      </div>
    </div>

    <!-- 已学功法 -->
    <template v-if="subTab === 'learned'">
      <div class="total-bonus">
        <div class="bonus-title">功法总加成</div>
        <div class="bonus-grid">
          <span v-if="totalBonuses.cultivationSpeed" class="bonus-item">速度+{{ (totalBonuses.cultivationSpeed * 100).toFixed(0) }}%</span>
          <span v-if="totalBonuses.breakthroughBonus" class="bonus-item">突破+{{ (totalBonuses.breakthroughBonus * 100).toFixed(0) }}%</span>
          <span v-if="totalBonuses.attack" class="bonus-item">攻击+{{ (totalBonuses.attack * 100).toFixed(0) }}%</span>
          <span v-if="totalBonuses.defense" class="bonus-item">防御+{{ (totalBonuses.defense * 100).toFixed(0) }}%</span>
          <span v-if="totalBonuses.hp" class="bonus-item">血量+{{ (totalBonuses.hp * 100).toFixed(0) }}%</span>
          <span v-if="totalBonuses.critRate" class="bonus-item">暴击+{{ (totalBonuses.critRate * 100).toFixed(0) }}%</span>
          <span v-if="totalBonuses.dodgeRate" class="bonus-item">闪避+{{ (totalBonuses.dodgeRate * 100).toFixed(0) }}%</span>
          <span v-if="totalBonuses.trueDamage" class="bonus-item">真伤+{{ totalBonuses.trueDamage }}</span>
        </div>
      </div>

      <div class="learned-list">
        <div v-for="tech in learnedTechniques" :key="tech.id" class="learned-row">
          <span class="tech-icon">📖</span>
          <span class="tech-name" :style="{ color: tech.color }">{{ tech.name }}</span>
          <span class="tech-rarity" :style="{ color: tech.color }">{{ tech.rarity }}</span>
          <span class="tech-bonus-summary">{{ getBonusSummary(tech) }}</span>
        </div>
      </div>
    </template>

    <!-- 功法商店 -->
    <template v-if="subTab === 'shop'">
      <!-- 境界筛选 -->
      <div class="realm-filter">
        <div
          v-for="(realm, index) in realms"
          :key="index"
          class="filter-btn"
          :class="{ active: filterRealm === index }"
          @click="filterRealm = index"
        >
          {{ realm.name.replace('期', '') }}
        </div>
      </div>

      <!-- 品级筛选 -->
      <div class="rarity-filter">
        <div
          v-for="rarity in rarities"
          :key="rarity.id"
          class="filter-btn"
          :class="{ active: filterRarity === rarity.id }"
          @click="filterRarity = filterRarity === rarity.id ? null : rarity.id"
        >
          <span :style="{ color: rarity.color }">{{ rarity.name }}</span>
        </div>
      </div>

      <!-- 功法列表 -->
      <div class="shop-list">
        <div
          v-for="tech in filteredTechniques"
          :key="tech.id"
          class="shop-card"
          :class="{ learned: isLearned(tech.id) }"
        >
          <div class="tech-header">
            <span class="tech-name" :style="{ color: tech.color }">{{ tech.name }}</span>
            <span class="tech-rarity" :style="{ color: tech.color }">{{ tech.rarity }}</span>
          </div>
          <div class="tech-desc">{{ tech.desc }}</div>
          <div class="tech-bonuses">
            <span v-for="(value, key) in getDisplayBonuses(tech.bonuses)" :key="key" class="bonus-tag">
              {{ value }}
            </span>
          </div>
          <div class="tech-source">
            <template v-if="tech.sources.free">
              <div class="learn-btn free" @click="onLearn(tech.id, 'free')">免费学习</div>
            </template>
            <template v-else-if="tech.sources.stones">
              <div
                class="learn-btn"
                :class="{ disabled: state.spiritStones < tech.sources.stones }"
                @click="onLearn(tech.id, 'stones')"
              >
                💎 {{ formatNumber(tech.sources.stones) }}
              </div>
            </template>
            <template v-else-if="tech.sources.dungeon">
              <div class="learn-btn dungeon">🏚️ 秘境掉落</div>
            </template>
            <template v-else-if="tech.sources.contribution">
              <div class="learn-btn sect">🏛️ 门派功法</div>
            </template>
          </div>
        </div>
      </div>
    </template>

    <!-- 结果提示 -->
    <div v-if="resultMsg" class="result-toast" :class="resultType">{{ resultMsg }}</div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { state, learnTechnique, formatNumber } from '../game/state.js'
import { TECHNIQUES, getAvailableTechniques, getTechniqueById, calcTechniqueBonuses } from '../game/techniques.js'
import { REALMS } from '../game/realms.js'

const subTab = ref('learned')
const filterRealm = ref(0)
const filterRarity = ref(null)
const resultMsg = ref('')
const resultType = ref('success')

const realms = REALMS

const rarities = [
  { id: '凡品', name: '凡品', color: '#8a8a9a' },
  { id: '灵品', name: '灵品', color: '#7ec4a8' },
  { id: '玄品', name: '玄品', color: '#ab47bc' },
  { id: '地品', name: '地品', color: '#ab47bc' },
  { id: '天品', name: '天品', color: '#ffd54f' },
  { id: '仙品', name: '仙品', color: '#ef5350' },
]

const learnedTechniques = computed(() => {
  return (state.learnedTechniques || ['basic']).map(id => getTechniqueById(id)).filter(Boolean)
})

const learnedCount = computed(() => (state.learnedTechniques || ['basic']).length)

const totalBonuses = computed(() => {
  return calcTechniqueBonuses(state.learnedTechniques || ['basic'])
})

const filteredTechniques = computed(() => {
  const learned = state.learnedTechniques || ['basic']
  return getAvailableTechniques(filterRealm.value).filter(tech => {
    if (learned.includes(tech.id)) return false
    if (filterRarity.value && tech.rarity !== filterRarity.value) return false
    return true
  })
})

function getDisplayBonuses(bonuses) {
  const items = []
  if (bonuses.cultivationSpeed) items.push(`速度+${(bonuses.cultivationSpeed * 100).toFixed(0)}%`)
  if (bonuses.breakthroughBonus) items.push(`突破+${(bonuses.breakthroughBonus * 100).toFixed(0)}%`)
  if (bonuses.resourceBonus) items.push(`资源+${(bonuses.resourceBonus * 100).toFixed(0)}%`)
  if (bonuses.attack) items.push(`攻击+${(bonuses.attack * 100).toFixed(0)}%`)
  if (bonuses.defense) items.push(`防御+${(bonuses.defense * 100).toFixed(0)}%`)
  if (bonuses.hp) items.push(`血量+${(bonuses.hp * 100).toFixed(0)}%`)
  if (bonuses.critRate) items.push(`暴击+${(bonuses.critRate * 100).toFixed(0)}%`)
  if (bonuses.dodgeRate) items.push(`闪避+${(bonuses.dodgeRate * 100).toFixed(0)}%`)
  if (bonuses.trueDamage) items.push(`真伤+${bonuses.trueDamage}`)
  if (bonuses.trueDefense) items.push(`真防+${bonuses.trueDefense}`)
  if (bonuses.spiritSense) items.push(`神识+${bonuses.spiritSense}`)
  if (bonuses.comprehension) items.push(`悟性+${bonuses.comprehension}`)
  if (bonuses.luck) items.push(`幸运+${bonuses.luck}`)
  return items
}

function getBonusSummary(tech) {
  const bonuses = tech.bonuses
  const parts = []
  if (bonuses.cultivationSpeed) parts.push(`速+${(bonuses.cultivationSpeed * 100).toFixed(0)}%`)
  if (bonuses.breakthroughBonus) parts.push(`突+${(bonuses.breakthroughBonus * 100).toFixed(0)}%`)
  if (bonuses.attack) parts.push(`攻+${(bonuses.attack * 100).toFixed(0)}%`)
  if (bonuses.defense) parts.push(`防+${(bonuses.defense * 100).toFixed(0)}%`)
  if (bonuses.hp) parts.push(`血+${(bonuses.hp * 100).toFixed(0)}%`)
  if (bonuses.critRate) parts.push(`暴+${(bonuses.critRate * 100).toFixed(0)}%`)
  return parts.slice(0, 3).join(' ')
}

function isLearned(id) {
  return (state.learnedTechniques || ['basic']).includes(id)
}

function onLearn(id, method) {
  if (isLearned(id)) return
  const result = learnTechnique(id, method)
  showResult(result.success ? 'success' : 'fail', result.reason || `学会了${result.technique?.name}！`)
}

function showResult(type, msg) {
  resultType.value = type
  resultMsg.value = msg
  setTimeout(() => { resultMsg.value = '' }, 2500)
}
</script>

<style scoped>
.technique-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.sub-tabs {
  display: flex;
  gap: 8px;
}

.sub-tab {
  flex: 1;
  text-align: center;
  padding: 8px;
  border-radius: 8px;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  font-size: 13px;
  color: var(--text-dim);
  cursor: pointer;
}

.sub-tab.active {
  border-color: var(--primary);
  color: var(--primary);
}

.total-bonus {
  background: var(--bg-card);
  border: 1px solid var(--border-gold);
  border-radius: 10px;
  padding: 12px;
}

.bonus-title {
  font-size: 12px;
  color: var(--primary);
  margin-bottom: 8px;
}

.bonus-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.bonus-item {
  font-size: 11px;
  color: var(--jade);
  background: var(--glow-jade);
  padding: 3px 8px;
  border-radius: 4px;
}

.learned-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.learned-row {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 8px;
  padding: 10px;
}

.tech-icon {
  font-size: 16px;
  flex-shrink: 0;
}

.tech-bonus-summary {
  font-size: 11px;
  color: var(--jade);
  flex-shrink: 0;
}

.tech-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
}

.tech-name {
  font-size: 14px;
  font-weight: bold;
  flex: 1;
}

.tech-rarity {
  font-size: 10px;
}

.tech-desc {
  font-size: 11px;
  color: var(--text-dim);
  margin-bottom: 6px;
}

.tech-bonuses {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 6px;
}

.bonus-tag {
  font-size: 10px;
  color: var(--jade);
  background: var(--glow-jade);
  padding: 2px 6px;
  border-radius: 3px;
}

/* 商店 */
.realm-filter, .rarity-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.filter-btn {
  padding: 6px 10px;
  border-radius: 6px;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  font-size: 11px;
  color: var(--text-dim);
  cursor: pointer;
}

.filter-btn.active {
  border-color: var(--primary);
  color: var(--primary);
}

.shop-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.shop-card {
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 10px;
  padding: 12px;
}

.shop-card.learned {
  opacity: 0.4;
}

.tech-source {
  margin-top: 6px;
}

.learn-btn {
  display: inline-block;
  padding: 6px 12px;
  border-radius: 6px;
  background: var(--bg-ink-light);
  border: 1px solid var(--border-ink);
  font-size: 11px;
  color: var(--primary);
  cursor: pointer;
}

.learn-btn:active {
  border-color: var(--primary);
}

.learn-btn.disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.learn-btn.free {
  border-color: var(--jade-dark);
  color: var(--jade);
}

.learn-btn.dungeon {
  border-color: var(--purple);
  color: var(--purple);
  cursor: default;
}

.learn-btn.sect {
  border-color: var(--blue);
  color: var(--blue);
  cursor: default;
}

.result-toast {
  position: fixed;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  padding: 8px 20px;
  border-radius: 20px;
  font-size: 13px;
  z-index: 999;
  animation: fadeInUp 0.3s ease;
}

.result-toast.success {
  background: rgba(106, 171, 138, 0.9);
  color: #fff;
}

.result-toast.fail {
  background: rgba(196, 74, 74, 0.9);
  color: #fff;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateX(-50%) translateY(10px); }
  to { opacity: 1; transform: translateX(-50%) translateY(0); }
}
</style>
