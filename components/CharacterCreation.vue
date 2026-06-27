<template>
  <div class="creation-screen">
    <div class="creation-bg"></div>
    <div class="creation-box">
      <div class="creation-title">凡人修仙传</div>
      <div class="creation-subtitle">—— 角色创建 ——</div>

      <!-- 性别 -->
      <div class="section">
        <div class="section-label">性别</div>
        <div class="gender-row">
          <div
            v-for="g in genders"
            :key="g.id"
            class="gender-btn"
            :class="{ active: form.gender === g.id }"
            @click="form.gender = g.id"
          >
            <span class="gender-icon">{{ g.icon }}</span>
            <span class="gender-name">{{ g.name }}</span>
          </div>
        </div>
      </div>

      <!-- 姓名 -->
      <div class="section">
        <div class="section-label">姓名</div>
        <div class="name-row">
          <input
            v-model="form.name"
            class="name-input"
            placeholder="输入姓名"
            maxlength="6"
          />
          <button class="random-btn" @click="randomizeName">🎲</button>
        </div>
      </div>

      <!-- 出身 -->
      <div class="section">
        <div class="section-label">出身</div>
        <div class="option-grid">
          <div
            v-for="bg in backgrounds"
            :key="bg.id"
            class="option-card"
            :class="{ active: form.backgroundId === bg.id }"
            @click="form.backgroundId = bg.id"
          >
            <div class="option-icon">{{ bg.icon }}</div>
            <div class="option-name">{{ bg.name }}</div>
            <div class="option-desc">{{ bg.desc }}</div>
          </div>
        </div>
      </div>

      <!-- 天赋 -->
      <div class="section">
        <div class="section-label">天赋</div>
        <div class="option-grid">
          <div
            v-for="talent in talents"
            :key="talent.id"
            class="option-card talent"
            :class="{ active: form.talentId === talent.id }"
            @click="form.talentId = talent.id"
          >
            <div class="option-icon">{{ talent.icon }}</div>
            <div class="option-name" :style="{ color: talent.color }">{{ talent.name }}</div>
            <div class="option-desc">{{ talent.desc }}</div>
          </div>
        </div>
        <button class="random-all-btn" @click="randomizeTalent">🎲 随机天赋</button>
      </div>

      <!-- 气运 -->
      <div class="section">
        <div class="section-label">气运</div>
        <div class="option-grid fortune">
          <div
            v-for="fortune in fortunes"
            :key="fortune.id"
            class="option-card fortune"
            :class="{ active: form.fortuneId === fortune.id }"
            @click="form.fortuneId = fortune.id"
          >
            <div class="option-icon">{{ fortune.icon }}</div>
            <div class="option-name" :style="{ color: fortune.color }">{{ fortune.name }}</div>
          </div>
        </div>
        <button class="random-all-btn" @click="randomizeFortune">🎲 随机气运</button>
      </div>

      <!-- 性格 -->
      <div class="section">
        <div class="section-label">性格</div>
        <div class="option-grid">
          <div
            v-for="p in personalities"
            :key="p.id"
            class="option-card"
            :class="{ active: form.personalityId === p.id }"
            @click="form.personalityId = p.id"
          >
            <div class="option-icon">{{ p.icon }}</div>
            <div class="option-name">{{ p.name }}</div>
            <div class="option-desc">{{ p.desc }}</div>
          </div>
        </div>
      </div>

      <!-- 灵根（随机展示） -->
      <div class="section">
        <div class="section-label">灵根（随机生成）</div>
        <div class="root-display">
          <span class="root-icon">{{ form.root?.icon }}</span>
          <span class="root-name" :style="{ color: form.root?.color }">{{ form.root?.name }}</span>
          <button class="random-btn small" @click="randomizeRoot">🎲</button>
        </div>
        <div class="root-desc">{{ form.root?.desc }}</div>
      </div>

      <!-- 开始按钮 -->
      <button class="start-btn" @click="onStart">踏入修仙之路</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import {
  GENDERS, BACKGROUNDS, TALENTS, FORTUNES, PLAYER_PERSONALITIES,
  randomTalent, randomFortune, randomName,
} from '../game/characterCreation.js'
import { randomSpiritRoot } from '../game/spiritRoot.js'

const emit = defineEmits(['start'])

const genders = GENDERS
const backgrounds = BACKGROUNDS
const talents = TALENTS
const fortunes = FORTUNES
const personalities = PLAYER_PERSONALITIES

const form = ref({
  gender: 'male',
  name: '',
  backgroundId: 'farmer',
  talentId: 'normal',
  fortuneId: 'normal_f',
  personalityId: 'gentle',
  root: null,
})

onMounted(() => {
  randomizeName()
  randomizeRoot()
  randomizeTalent()
  randomizeFortune()
})

function randomizeName() {
  form.value.name = randomName(form.value.gender)
}

function randomizeRoot() {
  form.value.root = randomSpiritRoot()
}

function randomizeTalent() {
  const t = randomTalent()
  form.value.talentId = t.id
}

function randomizeFortune() {
  const f = randomFortune()
  form.value.fortuneId = f.id
}

function onStart() {
  if (!form.value.name.trim()) return
  emit('start', {
    gender: form.value.gender,
    name: form.value.name.trim(),
    backgroundId: form.value.backgroundId,
    talentId: form.value.talentId,
    fortuneId: form.value.fortuneId,
    personalityId: form.value.personalityId,
    rootId: form.value.root?.id || 'earth',
  })
}
</script>

<style scoped>
.creation-screen {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
}

.creation-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(180deg, #0a0a12 0%, #1a1a3e 50%, #0a0a12 100%);
}

.creation-box {
  position: relative;
  width: 90%;
  max-width: 400px;
  max-height: 90vh;
  overflow-y: auto;
  background: rgba(26, 26, 46, 0.95);
  border: 1px solid #4fc3f7;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 0 40px rgba(79, 195, 247, 0.2);
}

.creation-title {
  text-align: center;
  font-size: 28px;
  font-weight: bold;
  color: #ffd54f;
  letter-spacing: 6px;
  margin-bottom: 4px;
}

.creation-subtitle {
  text-align: center;
  font-size: 13px;
  color: #8a8a9a;
  margin-bottom: 16px;
}

.section {
  margin-bottom: 14px;
}

.section-label {
  font-size: 13px;
  color: #ffd54f;
  margin-bottom: 8px;
}

.gender-row {
  display: flex;
  gap: 10px;
}

.gender-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border-radius: 10px;
  background: #252540;
  border: 1px solid #3a3a5a;
  cursor: pointer;
  transition: all 0.2s;
}

.gender-btn.active {
  border-color: #4fc3f7;
  background: #1a2a3e;
}

.gender-icon {
  font-size: 24px;
}

.gender-name {
  font-size: 15px;
  color: #e0d5c0;
}

.name-row {
  display: flex;
  gap: 8px;
}

.name-input {
  flex: 1;
  background: #252540;
  border: 1px solid #3a3a5a;
  border-radius: 8px;
  padding: 10px 12px;
  color: #e0d5c0;
  font-size: 15px;
  outline: none;
}

.name-input:focus {
  border-color: #4fc3f7;
}

.random-btn {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: #252540;
  border: 1px solid #3a3a5a;
  color: #e0d5c0;
  font-size: 18px;
  cursor: pointer;
}

.random-btn.small {
  width: 30px;
  height: 30px;
  font-size: 14px;
}

.option-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}

.option-grid.fortune {
  grid-template-columns: repeat(3, 1fr);
}

.option-card {
  background: #252540;
  border: 1px solid #3a3a5a;
  border-radius: 8px;
  padding: 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}

.option-card.active {
  border-color: #4fc3f7;
  background: #1a2a3e;
}

.option-card:active {
  border-color: #ffd54f;
}

.option-icon {
  font-size: 20px;
  margin-bottom: 2px;
}

.option-name {
  font-size: 12px;
  font-weight: bold;
  color: #e0d5c0;
  margin-bottom: 2px;
}

.option-desc {
  font-size: 10px;
  color: #8a8a9a;
  line-height: 1.3;
}

.random-all-btn {
  width: 100%;
  margin-top: 6px;
  padding: 6px;
  border-radius: 6px;
  background: #252540;
  border: 1px solid #3a3a5a;
  color: #8a8a9a;
  font-size: 12px;
  cursor: pointer;
}

.root-display {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #252540;
  border: 1px solid #3a3a5a;
  border-radius: 8px;
  padding: 10px;
}

.root-icon {
  font-size: 24px;
}

.root-name {
  font-size: 16px;
  font-weight: bold;
  flex: 1;
}

.root-desc {
  font-size: 12px;
  color: #8a8a9a;
  margin-top: 4px;
}

.start-btn {
  width: 100%;
  padding: 14px;
  border-radius: 10px;
  background: linear-gradient(135deg, #ffd54f, #ff8f00);
  color: #1a1a2e;
  font-size: 18px;
  font-weight: bold;
  letter-spacing: 4px;
  cursor: pointer;
  margin-top: 10px;
  box-shadow: 0 0 20px rgba(255, 213, 79, 0.3);
}

.start-btn:active {
  transform: scale(0.98);
}

/* 滚动条 */
.creation-box::-webkit-scrollbar {
  width: 4px;
}

.creation-box::-webkit-scrollbar-thumb {
  background: #555;
  border-radius: 2px;
}
</style>
