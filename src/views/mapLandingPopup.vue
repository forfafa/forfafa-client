<!-- SearchResultPopup.vue -->
<template>
  <transition name="slide-up">
    <div class="bottom-sheet" :class="{ expanded: isExpanded }">
       <!-- 닫기 버튼 -->
      <button class="close-btn" @click="closePopup">✕</button>
      <div class="handle" @click="togglePopup"></div>

      <div class="summary" v-if="!isExpanded">
         <p><i class="fa-solid fa-location-crosshairs mr10"></i>현재위치 처리 미적용</p>
        검색 결과: <strong>{{ visibleBranches.length }}</strong>건
        <div v-if="visibleBranches.length > 0">
          <h4>{{ visibleBranches[0].corpNm }}</h4>
          <p>{{ visibleBranches[0].addr }}</p>
        </div>
        <div v-else class="no-results">주변에 장소 정보가 없습니다.</div>
      </div>

      <div class="full-list" v-if="isExpanded">
        <ul>
          <li v-for="branch in visibleBranches" :key="branch.coId">
            <img v-if="branch.mainImg" :src="require(`@/assets/img/store/${branch.mainImg}`)" alt="main image" width="100%" height="200" />
            <h4>{{ branch.corpNm }}</h4>
            <p>{{ branch.addr }}</p>
            <p v-if="branch.distance">현재 위치에서 {{ formatDistance(branch.distance) }}</p>
          </li>
          <li class="branch-actions">
              <button @click="callPhone(branch.tel)">전화</button>
              <button @click="showOnMap(branch)">지도</button>
          </li>
        </ul>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { defineProps, ref } from 'vue'

defineProps({ visibleBranches: Array })
const isExpanded = ref(false)

function togglePopup() {
  isExpanded.value = !isExpanded.value
}

function formatDistance(distance) {
  return distance < 1000 ? `${Math.round(distance)}m` : `${(distance / 1000).toFixed(1)}km`
}


function callPhone(telNo) {
  if (confirm(`[☎ ${telNo}]\n전화통화 화면으로 이동 하시겠습니까?`)) {
    location.href = `tel:${telNo}`
  }
}

// 팝업 닫기 (팝업 숨김)
function closePopup() {
  isExpanded.value = false
}
</script>


<style scoped>
.bottom-sheet {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: #fff;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
  transition: height 0.3s ease;
  overflow: hidden;
  height: 120px;
}

.bottom-sheet.expanded {
  height: 70vh;
}

.handle {
  width: 40px;
  height: 6px;
  background: #ccc;
  border-radius: 3px;
  margin: 8px auto;
  cursor: pointer;
}

.summary, .full-list {
  padding: 16px;
}

.close-btn {
  position: absolute;
  top: 8px;
  right: 12px;
  background: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;
  z-index: 2;          /* handle, 텍스트보다 위에 표시 */
}
</style>
