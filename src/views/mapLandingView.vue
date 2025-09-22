<template>
  <div class="map_wrapwui">
    <input type="hidden" name="code" :value="code" />
    <input type="hidden" name="state" :value="state" />
    <div class="areaWrap">
      <form @submit.prevent="handleLogin">
        <HeaderComponent />
        <div class="map_box2w9" id="map">
          <div class="mag_boxatq">
            <input type="search" name="" id="" class="" placeholder="오늘은 어디로 갈까요?" >
            <i class="fa-solid fa-magnifying-glass"></i>
          </div>
          <div class="cat_boxatq flexType2">
            <div class="catBox flexType2" @click="completeRegion">
              <i class="fa-solid fa-headphones"></i>
              <a href="#" class="category">놀이시설</a>
            </div>
            <div class="catBox flexType2">
              <i class="fa-regular fa-hospital"></i>
              <a href="#" class="category">병원</a>
            </div>
            <div class="catBox flexType2">
              <i class="fa-solid fa-gamepad"></i>
              <a href="#" class="category">키즈카페</a>
            </div>
            <div class="catBox flexType2">
              <i class="fa-solid fa-utensils"></i>
              <a href="#" class="category">음식점</a>
            </div>
            <div class="catBox flexType2">
              <i class="fa-solid fa-headphones"></i>
              <a href="#" class="category">문화시설</a>
            </div>
          </div>
        </div>

        <NavComponent />
      </form>
    </div>
  </div>
</template>


<script setup>
/* global naver */
import HeaderComponent from '@/components/HeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'

import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

import axios from 'axios'
/* === 1️⃣  반응형 변수(unchanged) === */
const nearbyRegions = ref([]);
const loadingNearby = ref(false);
const errorNearby   = ref(null);


//const props = defineProps({
//  region: {
//    type: Object,
//    default: null
//  }
//})


//const emit = defineEmits(['reset-region'])

const router = useRouter()

let map = null
let marker = null

//const regionName = computed(() => {
//  return props.region ? props.region.name : '지역을 선택해주세요.';
//});


onMounted(() => {

  // 페이지가 로드되면 바로 호출 (원하면 버튼을 두고 싶다면 아래 `searchNearbyByCurrentLocation`
  // 을 버튼 클릭 핸들러로 연결하세요.)
  searchNearbyByCurrentLocation();

  
})


function completeRegion() {
  alert(`next process`);
  console.log('marker position:===' + marker.getPosition());
  router.push('/map/placeList');
}


/* ============================================================
   3️⃣  사용자 위치를 이용해 인근 동네를 검색
   ============================================================ */
const searchNearbyByCurrentLocation = async () => {
  loadingNearby.value = true;
  errorNearby.value   = null;

  try {
    const { latitude, longitude } = await getCurrentLocation();
    //const coord = `${latitude},${longitude}`; // 문자열 형태로 변환

    let center;
    // x: longitude, y: latitude
    center = new naver.maps.LatLng(latitude, longitude);
    

    map = new naver.maps.Map('map', {
      center: center,
      zoom: 15,
      mapTypeId: naver.maps.MapTypeId.NORMAL
    })

    marker = new naver.maps.Marker({
      position: center,
      map,
    })

    const regions = await getNearbyNeighborhood(latitude, longitude); // 별도 인자
    nearbyRegions.value = regions;
  } catch (err) {
    errorNearby.value = err.message || '위치를 가져오지 못했습니다.';
    nearbyRegions.value = []; // 에러 발생 시 목록을 비웁니다.
  } finally {
    loadingNearby.value = false;
  }
};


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
</script>






<style scoped>

.map_box2w9 {
  width: 90vw;
  height: 70vh;
  position: fixed;
  top:100px;

  overflow: hidden;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #bbb;
  margin-bottom: 24px;
}

#map {
  background-color: #ececec;
}


.mag_boxatq {
  position: relative;
  z-index: 10;
  width: 80vw;
  margin-top: 10px;
  margin-left: 10px;

}

.mag_boxatq input {
  border:1px solid #ccc;
  border-radius: 20px;
  width: 80vw;
  height:40px;
  line-height: 40px;
  font-size: 14px;
  padding-left: 20px;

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
  position: relative;
  z-index: 10;
  width: 80vw;
  height: 36px;
  margin-top: 10px;
  margin-left: 10px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;

}


.cat_boxatq .catBox {
  border-radius: 20px;
  /*border:1px solid var(--color1);*/
  box-shadow: 1px 1px 2px #00000020;
  /*border-width: 1px;
  //border-style: solid;
  //border-image: var(--gradient1) 1;*/
  width: auto;
  height: 30px;
  line-height: 30px;
  padding: 0 10px;
  margin-right: 10px;
  background-color: #fff;

}

.cat_boxatq .catBox i {
  margin-right: 10px;
  color:var(--color1);
}


/* 자녀등록 input area css end   ------------------------------ */

</style>