<template>
  <div class="container">
    <div class="registration-form">
      <h2 class="title">4. 정보 입력</h2>

      <!-- 필수 자녀 등록 -->
      <section>
        <input
          v-model="requiredChild.nickname"
          placeholder="닉네임을 입력해주세요."
          maxlength="12"
        />
        <p class="note">* 닉네임은 한글 최대 6자, 영어 최대 12자</p>
        <p class="advice" v-if="!isNicknameValid && requiredChild.nickname">
          닉네임 규격이 맞지않습니다
        </p>


        <input
          type="date"
          v-model="parentBirthdate"
          placeholder="부모 생년월일"
        />
      </section>

      <!-- 선택 자녀 등록 -->
      <section>
        <h3>자녀 등록 (선택 등록)</h3>
        <button @click="addOptionalChild">+ 자녀 추가하기</button>

        <div
          v-for="(child, index) in optionalChildren"
          :key="index"
          class="optional-child"
        >
          <input
            v-model="child.nickname"
            placeholder="자녀 닉네임을 입력해주세요."
          />
          <input
            type="date"
            v-model="child.birthdate"
            class="birthdate-input"
          />
          <div class="gender-toggle">
            <button
              type="button"
              :class="{ active: child.gender === '아들' }"
              @click="child.gender = '아들'"
            >
              아들
            </button>
            <button
              type="button"
              :class="{ active: child.gender === '딸' }"
              @click="child.gender = '딸'"
            >
              딸
            </button>
          </div>
          <button class="remove-button" @click="removeOptionalChild(index)">
            삭제
          </button>
        </div>
      </section>

      <button
        class="complete-button"
        :disabled="!isValidNickname(requiredChild.nickname)"
        @click="goNext"
      >
        다음
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const requiredChild = ref({ nickname: '' })
const isNicknameValid = ref(true)

watch(() => requiredChild.value.nickname, (newVal) => {
  isNicknameValid.value = isValidNickname(newVal)
})

function isValidNickname(nickname) {
  const korean = /^[가-힣]{1,6}$/
  const english = /^[a-zA-Z]{1,12}$/
  return korean.test(nickname) || english.test(nickname)
}

const parentBirthdate = ref('')

const optionalChildren = ref([
  { nickname: '', birthdate: '', gender: '아들' },
  { nickname: '', birthdate: '', gender: '딸' },
])

function addOptionalChild() {
  optionalChildren.value.push({
    nickname: '',
    birthdate: '',
    gender: '',
  })
}

function removeOptionalChild(index) {
  optionalChildren.value.splice(index, 1)
}


function goNext() {
  console.log('필수 자녀:', requiredChild.value)
  console.log('부모 생년월일:', parentBirthdate.value)
  console.log('선택 자녀들:', optionalChildren.value)
  alert('다음 단계로 이동합니다.')
  router.push('/registMember')
}
</script>

<style scoped>
.registration-form {
  max-width: 600px;
  margin: auto;
  padding: 1rem;
  font-family: sans-serif;
}

input {
  width: 100%;
  padding: 10px;
  margin-top: 8px;
  margin-bottom: 4px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 1rem;
}

.note {
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 1rem;
}

.optional-child {
  border: 1px solid #ddd;
  padding: 1rem;
  border-radius: 8px;
  margin-top: 1rem;
  background-color: #fafafa;
}

.gender-toggle {
  display: flex;
  gap: 10px;
  margin-top: 8px;
}

.gender-toggle button {
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  background-color: #f5f5f5;
  cursor: pointer;
}

.gender-toggle button.active {
  background-color: #ff9800;
  color: white;
  border-color: #ff9800;
}

.remove-button {
  margin-top: 10px;
  background-color: #e57373;
  color: white;
  border: none;
  padding: 8px;
  border-radius: 6px;
  cursor: pointer;
}

.complete-button {
  width: 100%;
  padding: 12px;
  background-color: #ff9800;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1em;
  cursor: pointer;
  margin-top: 2rem;
}

.complete-button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.complete-button:hover:not(:disabled) {
  background-color: #e68900;
}

.advice {
  color: red;
  font-size: 0.9rem;
  margin-top: 4px;
}

</style>