<template>
  <div class="achievement-panel">
    <!-- 成就统计 -->
    <div class="stats-card">
      <div class="stats-title">成就进度</div>
      <div class="stats-count">{{ state.achievements.length }} / {{ totalAchievements }}</div>
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
      </div>
    </div>

    <!-- 成就列表 -->
    <div v-for="(items, category) in categories" :key="category" class="category-section">
      <div class="category-title">{{ category }}</div>
      <div
        v-for="achievement in items"
        :key="achievement.id"
        class="achievement-card"
        :class="{ unlocked: isUnlocked(achievement.id) }"
      >
        <div class="ach-icon">{{ achievement.icon }}</div>
        <div class="ach-info">
          <div class="ach-name">{{ achievement.name }}</div>
          <div class="ach-desc">{{ achievement.desc }}</div>
          <div class="ach-reward">{{ achievement.rewardDesc }}</div>
        </div>
        <div class="ach-status">
          {{ isUnlocked(achievement.id) ? '✅' : '🔒' }}
        </div>
      </div>
    </div>

    <!-- 新成就弹窗 -->
    <div v-if="state.newAchievement" class="modal-mask" @click="dismissAchievement">
      <div class="modal-box" @click.stop>
        <div class="modal-icon">{{ state.newAchievement.icon }}</div>
        <div class="modal-title">成就解锁！</div>
        <div class="modal-name">{{ state.newAchievement.name }}</div>
        <div class="modal-desc">{{ state.newAchievement.desc }}</div>
        <div class="modal-reward">永久加成：{{ state.newAchievement.rewardDesc }}</div>
        <div class="modal-btn" @click="dismissAchievement">太棒了！</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { state, dismissAchievement } from '../game/state.js'
import { ACHIEVEMENTS, getAchievementCategories } from '../game/achievements.js'

const categories = computed(() => getAchievementCategories())
const totalAchievements = ACHIEVEMENTS.length

const progressPercent = computed(() => {
  return (state.achievements.length / totalAchievements * 100).toFixed(1)
})

function isUnlocked(id) {
  return state.achievements.includes(id)
}
</script>

<style scoped>
.achievement-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stats-card {
  background: linear-gradient(135deg, #1a1a3e, #252550);
  border: 1px solid #ffd54f;
  border-radius: 12px;
  padding: 16px;
  text-align: center;
}

.stats-title {
  font-size: 12px;
  color: #8a8a9a;
}

.stats-count {
  font-size: 24px;
  font-weight: bold;
  color: #ffd54f;
  margin: 4px 0;
}

.progress-bar {
  height: 8px;
  background: #0a0a12;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #ffd54f, #ff8f00);
  border-radius: 4px;
  transition: width 0.3s;
}

.category-section {
  margin-top: 4px;
}

.category-title {
  font-size: 14px;
  color: var(--primary);
  margin-bottom: 8px;
  padding-left: 4px;
}

.achievement-card {
  background: var(--bg-card);
  border: 1px solid var(--border-ink);
  border-radius: 10px;
  padding: 12px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 12px;
  opacity: 0.5;
  transition: all 0.2s;
}

.achievement-card.unlocked {
  opacity: 1;
  border-color: var(--jade);
}

.ach-icon {
  font-size: 28px;
  flex-shrink: 0;
}

.ach-info {
  flex: 1;
}

.ach-name {
  font-size: 14px;
  font-weight: bold;
  color: var(--text-ink);
  margin-bottom: 2px;
}

.ach-desc {
  font-size: 12px;
  color: var(--text-dim);
  margin-bottom: 2px;
}

.ach-reward {
  font-size: 11px;
  color: var(--jade);
}

.ach-status {
  font-size: 20px;
  flex-shrink: 0;
}

.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.modal-box {
  background: linear-gradient(135deg, #1a1a3e, #252550);
  border: 2px solid #ffd54f;
  border-radius: 16px;
  padding: 28px;
  width: 85%;
  max-width: 340px;
  text-align: center;
  box-shadow: 0 0 30px rgba(255, 213, 79, 0.3);
}

.modal-icon {
  font-size: 48px;
  margin-bottom: 8px;
}

.modal-title {
  font-size: 14px;
  color: #8a8a9a;
  margin-bottom: 4px;
}

.modal-name {
  font-size: 22px;
  font-weight: bold;
  color: #ffd54f;
  margin-bottom: 8px;
}

.modal-desc {
  font-size: 14px;
  color: #e0d5c0;
  margin-bottom: 8px;
}

.modal-reward {
  font-size: 13px;
  color: #66bb6a;
  margin-bottom: 16px;
  padding: 6px 12px;
  background: rgba(102, 187, 106, 0.1);
  border-radius: 6px;
  display: inline-block;
}

.modal-btn {
  background: linear-gradient(135deg, #ffd54f, #ff8f00);
  color: #1a1a2e;
  padding: 10px 28px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: bold;
  display: inline-block;
  cursor: pointer;
}
</style>
