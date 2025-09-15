<template>
  <div class="loca_wrapwui">
     <h2 class="title">3. 지역 설정</h2>
    <input type="hidden" name="code" :value="code" />
    <input type="hidden" name="state" :value="state" />
    <div class="areaWrap">
      <form @submit.prevent="handleLogin">
        <div class="loca_boxe4z inputType80vw flexType1" type="button">
          <button type="button" class="" @click="searchNearbyByCurrentLocation">
            <i class="fa-solid fa-location-crosshairs mr10"></i>현재 동네로 찾기
          </button>
        </div>

      
        <div class="loca_boxli6 flexCol">
          <h3 class="section-title">근처 동네</h3>
          <ul class="region-list">
            <li
              v-for="(region, index) in nearbyRegions"
              :key="index"
              @click="$emit('region-selected', region)"
              class="region-item"
            >
              {{ region.name }}
            </li>
          </ul>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios'
/* === 1️⃣  반응형 변수(unchanged) === */
const nearbyRegions = ref([]);
const loadingNearby = ref(false);
const errorNearby   = ref(null);


/* ============================================================+
   2️⃣  현재 위치를 가져오는 헬퍼
   ============================================================ */
const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser.'));
    } else {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          resolve({ latitude, longitude });
        },
        (err) => reject(err),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    }
  });
};

/* ============================================================
   3️⃣  사용자 위치를 이용해 인근 동네를 검색
   ============================================================ */
const searchNearbyByCurrentLocation = async () => {
  loadingNearby.value = true;
  errorNearby.value   = null;

  try {
    const { latitude, longitude } = await getCurrentLocation();
    //const coord = `${latitude},${longitude}`; // 문자열 형태로 변환
    const regions = await getNearbyNeighborhood(latitude, longitude); // 별도 인자
    nearbyRegions.value = regions;
  } catch (err) {
    errorNearby.value = err.message || '위치를 가져오지 못했습니다.';
    nearbyRegions.value = []; // 에러 발생 시 목록을 비웁니다.
  } finally {
    loadingNearby.value = false;
  }
};

/* ============================================================
   4️⃣  API 호출 함수 (이전 예시와 동일, encodeURIComponent 포함)
   ============================================================ */
const getNearbyNeighborhood = async (latitude, longitude) => {
  const base = process.env.API_BASE_URL || 'http://localhost:8080'
  const response = await axios.post(base + '/api/map/geocode', {
      latitude: latitude,
      longitude: longitude, 
      coordinate: ""
  })
  console.log("api/map/geocode", response) 

  const results = response.data.results;
  console.log("api/map/geocode data", results);

  if (!results || results.length === 0) {
    throw new Error('주소 정보를 가져오지 못했습니다.');
  }

  // API 결과에서 지역 목록을 추출하여 반환합니다.
  return results.map(item => {
    const region = item.region;
    const area1 = region.area1.name;
    const area2 = region.area2.name;
    const area3 = region.area3.name;
    const coords = region.area3.coords.center;
    return {
      name: `${area1} ${area2} ${area3}`.trim(),
      coords: { x: coords.x, y: coords.y }
    };
  });
};



/* ============================================================
   5️⃣  컴포넌트가 마운트될 때 바로 현재 위치 기반 검색
   ============================================================ */
onMounted(() => {
  // 페이지가 로드되면 바로 호출 (원하면 버튼을 두고 싶다면 아래 `searchNearbyByCurrentLocation`
  // 을 버튼 클릭 핸들러로 연결하세요.)
  searchNearbyByCurrentLocation();
});

</script>

<style scoped>
.region-search {
  max-width: 600px;
  margin: auto;
  padding: 1rem;
}

.search-bar {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  margin-bottom: 12px;
}
.location-button {
  width: 100%;
  padding: 10px;
  background-color: #ff9800;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  margin-bottom: 20px;
}
.section-title {
  font-size: 1.1rem;
  margin-bottom: 10px;
}
.region-list {
  list-style: none;
  padding: 0;
}
.region-item {
  padding: 10px;
  border-bottom: 1px solid #eee;
  cursor: pointer;
}
.region-item:hover {
  background-color: #fff3e0;
}
.loca_wrapwui {
  border:1px solid pink;
}
.loca_boxfxp {
  /* min-width:90vw; */
  border:none;
  border-radius: 5px;
  background-color: #ececec41;
}

.loca_boxfxp i {
  padding: 0 20px;
  color:#5c5c5c;
}

.loca_boxfxp input {
  min-width:90vw;
  border:none;
  background-color: transparent;
}

.loca_boxe4z {
  margin: 10px 0;
  border:none;
  border-radius: 10px;
  width: 100%;
  /* min-width:90vw;  */
  position: relative;

}

.loca_boxe4z i {
  color:#fff;
  /* padding: 0 20px;
  position: absolute;
  top:50%;
  transform: translateY(-50%);
  left:25%; */
}

.loca_boxe4z button {
  border:none;
  background-image: var(--gradient1);
  border-radius: 10px;
  width: 100%;
  height: 38px;
  /* max-width: 80vw; */
  color:#fff;
}

.loca_boxli6 .msg {
  font-weight: bold;
  font-size: 14px;
  padding-top: 10px;
  padding-bottom: 20px;
}

.loca_boxli6 .locaList {
  min-width: 90vw;
  min-height: 50px;
  height: 50px;
  line-height: 50px;

}

</style>