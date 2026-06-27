<template>
  <div class="sect-panel">
    <!-- 未加入门派：选择界面 -->
    <template v-if="!state.sectId">
      <div class="select-header">
        <div class="select-title">选择门派</div>
        <div class="select-hint">每次随机展示三家门派，选择一家加入</div>
        <div class="refresh-btn" @click="refreshSects">🎲 换一批</div>
      </div>

      <div class="sect-pool">
        <div
          v-for="sect in sectPool"
          :key="sect.id"
          class="pool-card"
          @click="onSelectSect(sect)"
        >
          <div class="pool-name">{{ sect.name }}</div>
          <div class="pool-desc">{{ sect.desc }}</div>
          <div class="pool-features">
            <span v-if="sect.techniques.length" class="feature-tag">📖 功法×{{ sect.techniques.length }}</span>
            <span v-if="sect.spells.length" class="feature-tag">⚡ 法术×{{ sect.spells.length }}</span>
            <span v-if="sect.alchemyRecipes.length" class="feature-tag">⚗️ 丹方×{{ sect.alchemyRecipes.length }}</span>
          </div>
          <div class="pool-task">每日任务：{{ sect.dailyTask?.name }}（+{{ sect.dailyTask?.contribution }}贡献）</div>
        </div>
      </div>
    </template>

    <!-- 已加入门派：门派界面 -->
    <template v-else>
      <!-- 门派信息 -->
      <div class="sect-info">
        <div class="sect-name">{{ currentSect?.name }}</div>
        <div class="sect-desc">{{ currentSect?.desc }}</div>
        <div class="sect-rank">身份：{{ currentRank?.name || '外门弟子' }}</div>
        <div class="contribution">贡献：{{ state.contribution }}</div>
        <div class="rank-progress" v-if="nextRank">
          距{{ nextRank.name }}还需 {{ nextRank.minContribution - state.contribution }} 贡献
        </div>
        <div class="leave-btn" @click="onLeaveSect">退出门派</div>
      </div>

      <!-- 每日任务 -->
      <div class="daily-task-card">
        <div class="task-title">📋 {{ currentSect?.dailyTask?.name }}</div>
        <div class="task-desc">{{ currentSect?.dailyTask?.desc }}</div>

        <div v-if="!state.sectDailyTask && !state.sectDailyDone" class="task-idle">
          <div class="task-reward">
            奖励：🏛️ {{ currentSect?.dailyTask?.contribution }} 贡献 · 💎 {{ currentSect?.dailyTask?.stones }} 灵石
          </div>
          <div class="start-btn" @click="onStartTask">开始任务</div>
        </div>

        <div v-if="state.sectDailyTask && !state.sectDailyDone" class="task-running">
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: taskProgress + '%' }"></div>
          </div>
          <div class="task-time">剩余 {{ taskTimeLeft }} 秒</div>
          <div
            class="claim-btn"
            :class="{ disabled: taskProgress < 100 }"
            @click="onClaimReward"
          >领取奖励</div>
        </div>

        <div v-if="state.sectDailyDone" class="task-done">
          ✅ 今日任务已完成
        </div>
      </div>

      <!-- 门派功法 -->
      <div class="section-title">门派功法</div>
      <div
        v-for="techId in (currentSect?.techniques || [])"
        :key="techId"
        class="sect-tech-card"
        :class="{ learned: isLearned(techId) }"
      >
        <div class="tech-info">
          <div class="tech-header">
            <span class="tech-name" :style="{ color: getTechColor(techId) }">{{ getTechName(techId) }}</span>
            <span class="tech-rarity" :style="{ color: getTechColor(techId) }">{{ getTechRarity(techId) }}</span>
          </div>
          <div class="tech-bonuses">
            <span v-if="getTechBonus(techId, 'speed')" class="bonus-tag">速度+{{ (getTechBonus(techId, 'speed') * 100).toFixed(0) }}%</span>
            <span v-if="getTechBonus(techId, 'breakthrough')" class="bonus-tag">突破+{{ (getTechBonus(techId, 'breakthrough') * 100).toFixed(0) }}%</span>
            <span v-if="getTechBonus(techId, 'resource')" class="bonus-tag">资源+{{ (getTechBonus(techId, 'resource') * 100).toFixed(0) }}%</span>
          </div>
        </div>
        <div v-if="!isLearned(techId)" class="tech-action">
          <div
            class="learn-btn"
            :class="{ disabled: state.contribution < getTechContributionCost(techId) }"
            @click="onLearnSectTech(techId)"
          >🏛️ {{ getTechContributionCost(techId) }}</div>
        </div>
        <div v-else class="learned-tag">已学会</div>
      </div>

      <!-- 门派法术 -->
      <div v-if="currentSect?.spells?.length" class="section-title">门派法术</div>
      <div
        v-for="spellId in (currentSect?.spells || [])"
        :key="spellId"
        class="sect-tech-card"
        :class="{ learned: isSpellLearned(spellId) }"
      >
        <div class="tech-info">
          <span class="tech-name">{{ getSpellName(spellId) }}</span>
        </div>
        <div v-if="!isSpellLearned(spellId)" class="tech-action">
          <div class="learn-btn" @click="onLearnSpell(spellId)">学习</div>
        </div>
        <div v-else class="learned-tag">已学会</div>
      </div>
    </template>

    <!-- 结果提示 -->
    <div v-if="resultMsg" class="result-toast" :class="resultType">{{ resultMsg }}</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { state, joinSect, learnTechnique, startSectDailyTask, claimSectDailyReward, formatNumber } from '../game/state.js'
import { SECTS, getAvailableSects, getSectRank } from '../game/sects.js'
import { getTechniqueById } from '../game/techniques.js'
import { getSpellById } from '../game/spells.js'

const resultMsg = ref('')
const resultType = ref('success')
const sectPool = ref([])

const currentSect = computed(() => SECTS.find(s => s.id === state.sectId))
const availableSects = computed(() => getAvailableSects(state.realmIndex))

const currentRank = computed(() => {
  if (!state.sectId) return null
  return getSectRank(state.sectId, state.contribution)
})

const nextRank = computed(() => {
  if (!currentSect.value) return null
  const ranks = currentSect.value.ranks
  const currentIdx = ranks.findIndex(r => r.name === currentRank.value?.name)
  return currentIdx < ranks.length - 1 ? ranks[currentIdx + 1] : null
})

const taskProgress = computed(() => {
  if (!state.sectDailyTask) return 0
  const elapsed = Date.now() - state.sectDailyTask.startTime
  return Math.min((elapsed / state.sectDailyTask.duration) * 100, 100)
})

const taskTimeLeft = computed(() => {
  if (!state.sectDailyTask) return 0
  const elapsed = Date.now() - state.sectDailyTask.startTime
  return Math.max(0, Math.ceil((state.sectDailyTask.duration - elapsed) / 1000))
})

onMounted(() => {
  refreshSects()
})

function refreshSects() {
  const available = availableSects.value
  const pool = []
  const shuffled = [...available].sort(() => Math.random() - 0.5)
  for (let i = 0; i < Math.min(3, shuffled.length); i++) {
    pool.push(shuffled[i])
  }
  sectPool.value = pool
}

function onSelectSect(sect) {
  const result = joinSect(sect.id)
  showResult(result.success ? 'success' : 'fail', result.reason || `加入${sect.name}成功！`)
}

function onLeaveSect() {
  state.sectId = null
  state.sectDailyTask = null
  state.sectDailyDone = false
  refreshSects()
  showResult('success', '已退出门派')
}

function getTechName(id) { return getTechniqueById(id)?.name || id }
function getTechColor(id) { return getTechniqueById(id)?.color || '#e0d5c0' }
function getTechRarity(id) { return getTechniqueById(id)?.rarity || '' }
function getTechBonus(id, type) { return getTechniqueById(id)?.bonuses?.[type] || 0 }
function getTechContributionCost(id) { return getTechniqueById(id)?.sources?.contribution || 0 }
function isLearned(id) { return (state.learnedTechniques || ['basic']).includes(id) }
function getSpellName(id) { return getSpellById(id)?.name || id }
function isSpellLearned(id) { return (state.learnedSpells || []).includes(id) }

function onLearnSectTech(techId) {
  if (isLearned(techId)) return
  const cost = getTechContributionCost(techId)
  if (state.contribution < cost) {
    showResult('fail', `贡献不足，需要 ${cost}`)
    return
  }
  const result = learnTechnique(techId, 'contribution')
  showResult(result.success ? 'success' : 'fail', result.reason || `学会了${result.technique?.name}！`)
}

function onLearnSpell(spellId) {
  if (isSpellLearned(spellId)) return
  const spell = getSpellById(spellId)
  if (!spell) return
  if (state.spiritStones < spell.cost) {
    showResult('fail', `灵石不足，需要 ${spell.cost}`)
    return
  }
  state.spiritStones -= spell.cost
  if (!state.learnedSpells) state.learnedSpells = []
  state.learnedSpells.push(spellId)
  showResult('success', `学会了${spell.name}！`)
}

function onStartTask() {
  const result = startSectDailyTask()
  showResult(result.success ? 'success' : 'fail', result.reason || '任务开始！')
}

function onClaimReward() {
  if (taskProgress.value < 100) return
  const result = claimSectDailyReward()
  if (result.success) {
    showResult('success', `获得 ${result.contribution} 贡献，${result.stones} 灵石！`)
  } else {
    showResult('fail', result.reason)
  }
}

function showResult(type, msg) {
  resultType.value = type
  resultMsg.value = msg
  setTimeout(() => { resultMsg.value = '' }, 2500)
}
</script>

<style scoped>
.sect-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* 选择界面 */
.select-header {
  text-align: center;
}

.select-title {
  font-size: 18px;
  font-weight: bold;
  color: var(--primary);
  letter-spacing: 2px;
}

.select-hint {
  font-size: 11px;
  color: var(--text-dim);
  margin-top: 4px;
}

.refresh-btn {
  display: inline-block;
  margin-top: 8px;
  padding: 6px 16px;
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 6px;
  font-size: 12px;
  color: var(--text-ink);
  cursor: pointer;
}

.refresh-btn:active {
  border-color: var(--primary);
}

.sect-pool {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.pool-card {
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 10px;
  padding: 14px;
  cursor: pointer;
  transition: all 0.2s;
}

.pool-card:active {
  border-color: var(--primary);
  background: var(--bg-card-hover);
}

.pool-name {
  font-size: 16px;
  font-weight: bold;
  color: var(--jade);
  margin-bottom: 4px;
}

.pool-desc {
  font-size: 12px;
  color: var(--text-dim);
  margin-bottom: 8px;
}

.pool-features {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 6px;
}

.feature-tag {
  font-size: 10px;
  color: var(--blue);
  background: rgba(106, 154, 196, 0.1);
  padding: 2px 6px;
  border-radius: 4px;
}

.pool-task {
  font-size: 10px;
  color: var(--primary);
}

/* 门派界面 */
.sect-info {
  background: linear-gradient(135deg, var(--bg-card), rgba(26, 42, 30, 0.8));
  border: 1px solid var(--jade-dark);
  border-radius: 10px;
  padding: 14px;
  position: relative;
}

.sect-name {
  font-size: 18px;
  font-weight: bold;
  color: var(--jade);
  margin-bottom: 4px;
}

.sect-desc {
  font-size: 11px;
  color: var(--text-dim);
  margin-bottom: 6px;
}

.sect-rank {
  font-size: 12px;
  color: var(--primary);
}

.contribution {
  font-size: 12px;
  color: var(--primary);
}

.rank-progress {
  font-size: 10px;
  color: var(--text-dim);
  margin-top: 2px;
}

.leave-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  font-size: 10px;
  color: var(--danger);
  padding: 4px 8px;
  border: 1px solid var(--danger);
  border-radius: 4px;
  cursor: pointer;
}

.leave-btn:active {
  background: rgba(196, 74, 74, 0.2);
}

/* 每日任务 */
.daily-task-card {
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 10px;
  padding: 12px;
}

.task-title {
  font-size: 13px;
  font-weight: bold;
  color: var(--primary);
  margin-bottom: 4px;
}

.task-desc {
  font-size: 11px;
  color: var(--text-dim);
  margin-bottom: 8px;
}

.task-reward {
  font-size: 11px;
  color: var(--jade);
  margin-bottom: 8px;
}

.start-btn, .claim-btn {
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  color: var(--bg-ink);
  padding: 8px 20px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: bold;
  text-align: center;
  cursor: pointer;
  border: none;
}

.start-btn:active, .claim-btn:active {
  transform: scale(0.96);
}

.claim-btn.disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.progress-bar {
  height: 8px;
  background: var(--bg-ink);
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid var(--border-ink);
  margin-bottom: 6px;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--jade-dark), var(--jade));
  border-radius: 4px;
  transition: width 1s linear;
}

.task-time {
  font-size: 11px;
  color: var(--text-dim);
  margin-bottom: 8px;
}

.task-done {
  font-size: 13px;
  color: var(--jade);
  text-align: center;
}

/* 门派功法/法术 */
.section-title {
  font-size: 13px;
  color: var(--primary);
  letter-spacing: 1px;
}

.sect-tech-card {
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 8px;
  padding: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.sect-tech-card.learned {
  opacity: 0.5;
}

.tech-info {
  flex: 1;
  min-width: 0;
}

.tech-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
}

.tech-name {
  font-size: 13px;
  font-weight: bold;
}

.tech-rarity {
  font-size: 10px;
}

.tech-bonuses {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.bonus-tag {
  font-size: 10px;
  color: var(--jade);
  background: var(--glow-jade);
  padding: 2px 5px;
  border-radius: 3px;
}

.tech-action {
  flex-shrink: 0;
}

.learn-btn {
  background: var(--bg-ink-light);
  border: 1px solid var(--border-ink);
  border-radius: 6px;
  padding: 6px 10px;
  font-size: 11px;
  color: var(--primary);
  cursor: pointer;
  white-space: nowrap;
}

.learn-btn:active {
  border-color: var(--primary);
}

.learn-btn.disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.learned-tag {
  font-size: 10px;
  color: var(--jade);
  white-space: nowrap;
}

/* 结果提示 */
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
