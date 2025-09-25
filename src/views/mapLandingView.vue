<template>
  <div class="map_wrapwui">
    <HeaderComponent />
    <NavComponent />

    <div class="areaWrap">
      <div class="map_box2w9" id="map">
        <div v-if="loading" class="map_overlay">로딩 중...</div>
        <div v-if="error" class="map_overlay">{{ error }}</div>

        <div class="mag_boxatq">
          <input type="search" placeholder="오늘은 어디로 갈까요?" @keyup.enter="searchByKeyword">
          <i class="fa-solid fa-magnifying-glass"></i>
        </div>
        <div class="cat_boxatq flexType2">
          <div class="catBox flexType2" @click="completeRegion('놀이시설')">
            <i class="fa-solid fa-headphones"></i>
            <span class="category">놀이시설</span>
          </div>
          <div class="catBox flexType2" @click="completeRegion('병원')">
            <i class="fa-regular fa-hospital"></i>
            <span class="category">병원</span>
          </div>
          <div class="catBox flexType2" @click="completeRegion('키즈카페')">
            <i class="fa-solid fa-gamepad"></i>
            <span class="category">키즈카페</span>
          </div>
          <div class="catBox flexType2" @click="completeRegion('음식점')">
            <i class="fa-solid fa-utensils"></i>
            <span class="category">음식점</span>
          </div>
          <div class="catBox flexType2" @click="completeRegion('문화시설')">
            <i class="fa-solid fa-headphones"></i>
            <span class="category">문화시설</span>
          </div>
        </div>
      </div>

      <div class="branch-list">
        <div class="list-header">
          검색 결과: <strong>{{ visibleBranches.length }}</strong>건
        </div>
        <ul>
          <li v-for="branch in visibleBranches" :key="branch.BROF_CD">
            <div class="branch-info">
              <h4>{{ branch.corpNm }}</h4>
              <p>{{ branch.addr }}</p>
              <p v-if="branch.distance">현재 위치에서 {{ formatDistance(branch.distance) }}</p>
            </div>
            <div class="branch-actions">
              <button @click="callPhone(branch.REP_TELNO)">전화</button>
              <button @click="showOnMap(branch)">지도</button>
            </div>
          </li>
        </ul>
        <div v-if="!loading && visibleBranches.length === 0" class="no-results">
          주변에 장소 정보가 없습니다.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
/* global naver */
import HeaderComponent from '@/components/HeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'
import locationIcon from '@/assets/img/location.png'

import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const loading = ref(true)
const error = ref(null)

const map = ref(null)
const centerLatLng = ref(null)
const latitude = ref('')
const longitude = ref('')

const allBranches = ref([])
const markers = ref([])
const infoWindows = ref([])

const visibleBranches = computed(() => {
  if (!map.value || allBranches.value.length === 0) return []
  const mapBounds = map.value.getBounds()
  return allBranches.value
    .filter(branch => {
      const point = new naver.maps.LatLng(branch.lat, branch.lng)
      return mapBounds.hasPoint(point)
    })
    .sort((a, b) => a.distance - b.distance)
})

onMounted(async () => {
  try {
    await waitForNaverMap(); // ← 추가된 대기 함수
    const coords = await getCurrentLocation()
    latitude.value = coords.latitude
    longitude.value = coords.longitude
    centerLatLng.value = new naver.maps.LatLng(latitude.value, longitude.value)

    map.value = new naver.maps.Map('map', {
      center: centerLatLng.value,
      zoom: 15,
      minZoom: 13,
      maxZoom: 20,
      mapTypeId: naver.maps.MapTypeId.NORMAL      
    })

    /* 변경점 */
    naver.maps.Event.once(map.value, 'init', function () {       
        map.value.setOptions({
            mapTypeControl: true,
            scaleControl: false,
            logoControl: false,
            zoomControl: false,
        });

        // ✅ 내 위치 마커 추가
        new naver.maps.Marker({
          position: centerLatLng.value,
          map: map.value,
          title: '내 위치',
          icon: {
            url: locationIcon,
            size: new naver.maps.Size(28, 40),
            scaledSize: new naver.maps.Size(28, 40)
          }
        })

        showBranchOnMap(coords);

        naver.maps.Event.addListener(map.value, 'idle', function() {
          loadBranchData();
        });
    });

    

   

  } catch (err) {
    error.value = '현재 위치를 확인할 수 없습니다. 위치 권한을 허용했는지 확인해주세요.';
    console.error(err)
  } finally {
    loading.value = false
  }
})


const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported.'));
    } else {
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve(pos.coords),
        (err) => reject(err),
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    }
  });
};

function showBranchOnMap(branch) {
  const position = new naver.maps.LatLng(branch.lat, branch.lng);
  map.value.setCenter(position);
  map.value.setZoom(17);
  
  openInfoWindow(branch);
  
}

function openInfoWindow(branch) {
  const index = allBranches.value.findIndex(b => b.coId === branch.coId);
  if (index !== -1) {
    infoWindows.value.forEach(iw => iw.close());
    infoWindows.value[index].open(map.value, markers.value[index]);
  }

  
}



async function loadBranchData() {
  if (!map.value || !centerLatLng.value) {
    console.warn('지도 또는 중심 좌표가 설정되지 않았습니다.')
    return
  }
  console.log("111");
  
  markers.value.forEach(marker => marker.setMap(null))
  markers.value = []
  infoWindows.value.forEach(info => info.close())
  infoWindows.value = []

  const bounds = map.value.getBounds()

  try {
    const base = process.env.API_BASE_URL || 'http://localhost:8080'
    const response = await axios.post(base + '/api/map/getCorpList', {
      latitude: latitude.value,
      longitude: longitude.value,
      coordinate: bounds.toString()
    })

    console.log("response:==" + response.data)

    const branches = response.data.data || []

    allBranches.value = branches.map(branch => {
      const branchPoint = new naver.maps.Point(branch.lat, branch.lng)
      const distance = map.value.getProjection().getDistance(centerLatLng.value, branchPoint)
      return { ...branch, distance }
    })

    allBranches.value.forEach((branch, index) => {
      const position = new naver.maps.LatLng(branch.lat, branch.lng)

      const marker = new naver.maps.Marker({
        position,
        map: map.value,
        title: `${branch.corpNm}[${index}]`,
        icon: {
          url: locationIcon,
          size: new naver.maps.Size(28, 40),
          scaledSize: new naver.maps.Size(28, 40)
        }
      })

      const infoWindow = new naver.maps.InfoWindow({
        content: `
          <div class="map-infowindow">
            <strong>${branch.corpNm}</strong>
            <p>${branch.addr.substring(0, 14)}...</p>
            <span>☎ ${branch.tel}</span>
          </div>
        `,
        maxWidth: 180,
        backgroundColor: 'transparent',
        borderWidth: 0,
        disableAnchor: true
      })

      markers.value.push(marker)
      infoWindows.value.push(infoWindow)

      naver.maps.Event.addListener(marker, 'click', () => {
        infoWindows.value.forEach(iw => iw.close())
        infoWindow.open(map.value, marker)
      })
    })
  } catch (e) {
    console.error('지점 데이터 로딩 실패:', e)
    error.value = '데이터를 불러오는 중 오류가 발생했습니다.'
  }
}

function completeRegion(category) {
  alert(`${category} 목록으로 이동합니다.`)
  router.push({ path: '/map/placeList', query: { category } });
}

function searchByKeyword(event) {
  alert(`'${event.target.value}' 키워드로 검색합니다.`)
}

function callPhone(telNo) {
  if (confirm(`[☎ ${telNo}]\n전화통화 화면으로 이동 하시겠습니까?`)) {
    location.href = `tel:${telNo}`
  }
}


function waitForNaverMap() {
  return new Promise((resolve, reject) => {
    console.log(reject)
    const check = () => {
      if (window.naver && window.naver.maps) {
        resolve();
      } else {
        setTimeout(check, 100);
      }
    };
    check();
  });
}



function formatDistance(distance) {
  if (distance < 1000) {
    return `${Math.round(distance)}m`;
  }
  return `${(distance / 1000).toFixed(1)}km`;
}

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
</style>