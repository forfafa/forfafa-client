<template>
  <HeaderComponent />
  <div class="map_wrapwui">
    
    

    <div class="areaWrap">
      <MapHeaderComponent 
       :loading="false"
        :error="''"
        @category-selected="handleCategorySelected"
        @region-completed="handleRegionCompleted"
        @branches-updated="handleBranchesUpdated"
      />


     

    </div>
  </div>

  <!-- div :class="{ typeRecommProd: true, active: visibleBranches.length > 0 }"-->

  <div class="typeRecommProd active">
      <button type="button" id="btnRecommProd" class="btnRecommProd" @click="isModalOpen = true">
        <div class="summary">
          <span v-if="visibleBranches.length">
             주변 정보 : <strong>{{ visibleBranches.length }}</strong>건
            <h4>{{ visibleBranches[0].corpNm }}</h4>
            <p>{{ visibleBranches[0].addr }}</p>
          </span>
          <span v-else class="no-results">주변에 장소 정보가 없습니다.</span>
        </div>
      </button>
  </div>
  <NavComponent />


  
  <MapLandingPopup v-if="isModalOpen" @close="isModalOpen = false" :visibleBranches="visibleBranches" />
</template>

<script setup>

import MapHeaderComponent from '@/components/MapHeaderComponent.vue';
import HeaderComponent from '@/components/HeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'
import MapLandingPopup from '@/views/MapLandingPopup.vue'

import { ref, onMounted} from 'vue'
//import { useRouter } from 'vue-router'
//import axios from 'axios'
const visibleBranches = ref([]);   // 부모 내부 상태


/* ---------- 모달팝업 상태 ---------- */
const isModalOpen = ref(false)

/* ---------- 3️⃣  이벤트 핸들러 ---------- */
function handleCategorySelected(cat) {
  // 카테고리 선택 시, 필요한 로직(필터링 등)을 여기에 구현
  console.log('선택된 카테고리:', cat);
}

function handleRegionCompleted(region) {
  // 지역 완성 시 필요한 로직(필터링 등)을 여기에 구현
  console.log('완료된 지역:', region);
}


function handleBranchesUpdated(branches) {
  // 지점 목록이 업데이트 되었을 때 필요한 로직을 여기에 구현
  console.log('업데이트된 지점 목록:', branches);
  visibleBranches.value = branches;   // 부모 상태 갱신
}

// -------------- 마운트 시 데이터 로딩 ------------------
onMounted(async () => {
  
  console.log('MapLandingView mounted')
})


</script>


<style scoped>
/* 기존 스타일 유지 */
.map_wrapwui {
  position: relative;
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
}
.areaWrap {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  padding: 10px;
  overflow: hidden;
}
.map_box2w9 {
  width: 100%;
  height: 50vh; /* Adjust height */
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #bbb;
  margin-bottom: 16px;
}
#map {
  width: 100%;
  height: 700px;
  background-color: #ececec;
}
.map_overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(255,255,255,0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
}
.mag_boxatq {
  position: absolute;
  top: 10px;
  left: 10px;
  right: 10px;
  z-index: 5;
}
.mag_boxatq input {
  border:1px solid #ccc;
  border-radius: 20px;
  width: 100%;
  height:40px;
  line-height: 40px;
  font-size: 14px;
  padding: 0 40px 0 20px;
  box-sizing: border-box;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
.mag_boxatq i {
  position: absolute;
  top:50%;
  transform: translateY(-50%);
  right:15px;
  font-size: 18px;
  color:#9c9c9c;
}
.cat_boxatq {
  position: absolute;
  top: 60px;
  left: 10px;
  right: 10px;
  z-index: 5;
  height: 36px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}
.cat_boxatq::-webkit-scrollbar {
  display: none;
}
.cat_boxatq .catBox {
  cursor: pointer;
  border-radius: 20px;
  box-shadow: 1px 1px 2px #00000020;
  width: auto;
  height: 30px;
  line-height: 30px;
  padding: 0 12px;
  margin-right: 8px;
  background-color: #fff;
  flex-shrink: 0;
}
.cat_boxatq .catBox i {
  margin-right: 8px;
  color:var(--color1);
}
.cat_boxatq .catBox .category {
  font-size: 13px;
  white-space: nowrap;
}

/* 새로운 목록 스타일 */
.branch-list {
  flex-grow: 1;
  overflow-y: auto;
  background: #f9f9f9;
  border-radius: 8px;
}
.list-header {
  padding: 10px 15px;
  font-size: 14px;
  background: #fff;
  border-bottom: 1px solid #eee;
}
.branch-list ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.branch-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  border-bottom: 1px solid #eee;
  background: #fff;
}
.branch-info h4 {
  margin: 0 0 5px 0;
  font-size: 16px;
}
.branch-info p {
  margin: 0;
  font-size: 13px;
  color: #666;
}
.branch-actions button {
  margin-left: 5px;
  padding: 5px 10px;
  border: 1px solid var(--color1);
  background: #fff;
  color: var(--color1);
  border-radius: 5px;
  cursor: pointer;
}
.branch-actions button:last-child {
  background: var(--color1);
  color: #fff;
}
.no-results {
  text-align: center;
  padding: 40px;
  color: #888;
}

/* 지도 위 UI 스타일 */
:deep(.user-marker) {
  width: 20px;
  height: 20px;
  background-color: var(--color1);
  border-radius: 50%;
  border: 3px solid #fff;
  box-shadow: 0 0 5px rgba(0,0,0,0.5);
}
:deep(.map-infowindow) {
  padding: 10px;
  background: #fff;
  border-radius: 5px;
  font-size: 12px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
}
:deep(.map-infowindow strong) {
  font-size: 14px;
  display: block;
  margin-bottom: 5px;
}
:deep(.map-infowindow p) {
  margin: 0;
}


.typeRecommProd.active {
  bottom: var(--size70);
}

.typeRecommProd {
  position: fixed;
  bottom: calc(var(--size20) * -1);
  left: 0;
  right: 0;
  width: 100%;
  padding: var(--size12) var(--size24) var(--size32);
  margin-bottom: calc(env(safe-area-inset-bottom) / 2);
  border-radius: var(--size20) var(--size20) 0 0  ;
  background: var(--color1);
  box-shadow: 0 calc(var(--size4) + -1)  var(--size6) var(--size4) rgba(211,219,228,.8);
  transition: bottom .3s ease-in-out;
  -webkit-transition: bottom .3s ease-in-out;
  z-index: 999;
}

.btnRecommProd {
  /*position: absolute; */
  left: 50px;
  transform: translate(5%, 0%);
  background-color: transparent; /* 배경 투명 */
  border: none; /* 테두리 제거 */
  color: #fff; /* 글자색 */
  font-size: var(--size12);
  cursor: pointer;
}

.no-results {
  text-align: center;
  color: #fff;
}
</style>