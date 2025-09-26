<template>
<div class="container">
  <div class="complete-page">
    <h2 class="title">5. 가입 완료</h2>
    <p>가입이 완료되었습니다. 마이페이지에서 추가 정보를 등록하면 더 많은 서비스를 이용할 수 있어요.</p>

    <section class="category-section">
      <h3>관심 카테고리 설정</h3>
      <p>육아 카테고리를 설정해주세요.</p>

      <div class="category-grid">
        <button
          v-for="(category, index) in categories"
          :key="index"
          :class="{ selected: selectedCategories.includes(category) }"
          @click="toggleCategory(category)"
        >
          {{ category }}
        </button>
      </div>
    </section>

    <button class="complete-button"   @click="goHome">포파파 즐기러 가기</button>
  </div>
</div>  
</template>



<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'  

const router = useRouter()

const categories = [
  '여행 캠핑',
  '스포츠 엔터테인먼트',
  '게임 E 스포츠',
  '자동차 바이크',
  '테크 디지털 기계',
  '공연 전시회',
  '사진 그림',
  '반려견 반려묘',
  '낚시 아웃도어',
  '자기계발 재테크',
]

const selectedCategories = ref([])

function toggleCategory(category) {
  const index = selectedCategories.value.indexOf(category)
  if (index > -1) {
    selectedCategories.value.splice(index, 1)
  } else {
    selectedCategories.value.push(category)
  }
}

function goHome() {
  //console.log('선택된 카테고리:', selectedCategories.value)
  router.push('/home')  
  // 실제 앱에서는 라우터를 통해 페이지 이동 처리
}
</script>

<style scoped>

.complete-page {
  max-width: 600px;
  margin: auto;
  padding: 2rem;
  font-family: 'Noto Sans KR', sans-serif;
}

h2 {
  font-size: 1.8rem;
  margin-bottom: 1rem;
}

p {
  margin-bottom: 1.5rem;
}

.category-section h3 {
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
}

.category-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.category-grid button {
  padding: 0.6rem 1rem;
  border-radius: 20px;
  border: 1px solid #ccc;
  background-color: #f5f5f5;
  cursor: pointer;
  transition: 0.2s;
}

.category-grid button.selected {
  background-color: #4caf50;
  color: white;
  border-color: #4caf50;
}

.go-button {
  margin-top: 2rem;
  padding: 0.8rem 1.5rem;
  background-color: #2196f3;
  color: white;
  border: none;
  border-radius: 8px;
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
}
.complete-button:hover {
  background-color: #e68900;
}
</style>
