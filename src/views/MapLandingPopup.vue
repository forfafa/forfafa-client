<!-- SearchResultPopup.vue -->
<template>
  <transition name="slide-up">
     <div class="modal-overlay" @click.self="$emit('close')">
      
      <div class="modal-content">
        <div class="popup-handle"></div>
          <button class="close-btn" @click="$emit('close')">✕</button>
          <div class="handle" @click="togglePopup"></div>

          <div class="summary" v-if="!isExpanded">
            <!-- p><i class="fa-solid fa-location-crosshairs mr10"></i>현재위치 처리 미적용</p -->
            검색 결과: <strong>{{ visibleBranches.length }}</strong>건
            <div class="map_boxzzl">
              <MapPlacePieceComponent />
            </div>
          </div>

      <div class="full-list">
        <ul>
          <li v-for="branch in visibleBranches" :key="branch.coId" >
            <div class="branch-info"  @click="goToBranchDetail(branch)">
              <img v-if="branch.mainImg" :src="require(`@/assets/img/store/${branch.mainImg}`)" alt="main image" width="100%" height="200" />
              <h4>{{ branch.corpNm }}</h4>
              <p>{{ branch.addr }}</p>
              <p v-if="branch.distance">현재 위치에서 {{ formatDistance(branch.distance) }}</p>
            </div>
            <div class="branch-actions">

              <button @click="callPhone(branch.tel)">전화</button>              
              <button @click="showOnMap(branch)">지도</button>
            </div>
          </li>
        </ul>
      </div>
      </div>
      
    </div>
  </transition>
</template>




<script setup>
import { defineProps, ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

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


function goToBranchDetail(branch) {
  router.push({
    path: '/map/placeDetail',
    query: {
      coId: branch.coId,
      corpNm: branch.corpNm
    }
  })
}

// 팝업 닫기 (팝업 숨김)
//function closePopup() {
//  isExpanded.value = false
//}
</script>


<style scoped>


.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.4); /* 어두운 배경 */
  display: flex;
  justify-content: center;
  align-items: center; /* 중앙 정렬 */
  z-index: 1000;
}


.modal-content {
  margin-top: 80px;
  width: 97%;
  height: 100%;
  background: white;
   border-radius: 16px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  box-sizing: border-box;
  overflow-y: auto;
  animation: floatUp 0.3s ease-out;
  position: relative;
  justify-content: center;  /* 가로 중앙 정렬 */
  align-items: center;      /* 세로 중앙 정렬 */
}

/* 상단 핸들바 */
.popup-handle {
  width: 40px;
  height: 5px;
  background: #ccc;
  border-radius: 3px;
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
}

/* 트랜지션 */
.popup-slide-enter-active,
.popup-slide-leave-active {
  transition: transform 2s ease;
}
.popup-slide-enter-from,
.popup-slide-leave-to {
  transform: translateY(100%);
}
.popup-slide-enter-to,
.popup-slide-leave-from {
  transform: translateY(0);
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