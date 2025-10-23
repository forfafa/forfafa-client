<template>
  <div class="map_box2w9" id="map">
    <div v-if="props.loading" class="map_overlay">로딩 중…</div>
    <div v-else-if="props.error" class="map_overlay">{{ props.error }}</div>
    <div v-else>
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
  </div>

</template>

<script setup>
/* global naver */
import { ref, onMounted, defineProps, defineEmits, computed } from 'vue';
//import { useRouter } from 'vue-router'
import axios from 'axios';
import locationIcon from '@/assets/img/location.png'

//const router = useRouter()
const map = ref(null);
const latitude = ref('')
const longitude = ref('')
const coords = ref('')
const allBranches = ref([])
const markers = ref([]) 
const infoWindows = ref([])
const error = ref(null)
//const centerLatLng = ref(null)

 /* ---------- 1️⃣  Props  ---------- */
const props = defineProps({
  /* 표시될 지도 로딩 여부 */
  loading: Boolean,
  /* 에러 메시지 */
  error: String,
  /* 현재 선택된 카테고리 값 */
  selectedCategory: String
});

/* ---------- 2️⃣  Emits  ---------- */
const emit = defineEmits([
  /* 카테고리 박스를 클릭했을 때 부모에게 전달 */
  'category-selected',
  /* 외부에서 지정한 region(지역)을 “완료”했을 때 전달 */
  'region-completed', 
  /* 지점 정보가 업데이트 되었을 때 부모에게 전달 */
  'branches-updated'
]);

 
const visibleBranches = computed(() => {
  if (!map.value) return []
  return allBranches.value
    .filter(branch => {
      const point = new naver.maps.LatLng(branch.lat, branch.lng)
      return map.value.getBounds().hasPoint(point)
    })
    .sort((a, b) => a.distance - b.distance)
})



onMounted(async () => {
  const coords = await getCurrentLocation()
  latitude.value = coords.latitude
  longitude.value = coords.longitude
  
  const centerLatLng = new naver.maps.LatLng(latitude.value, longitude.value);
  console.log('centerLatLng:' + centerLatLng);

   // 3️⃣  Create the map
        map.value = new naver.maps.Map('map', {
          center: centerLatLng,
          zoom: 12,
        });

        naver.maps.Event.once(map.value, 'init', () => {


          // ✅ 내 위치 마커 추가
          new naver.maps.Marker({
            position: centerLatLng,
            map: map.value,
            title: '내 위치',
            icon: {
              url: locationIcon,
              size: new naver.maps.Size(28, 40),
              scaledSize: new naver.maps.Size(28, 40)
            }
          })

           console.log('Naver Marker is ready!');

          showBranchOnMap(coords);

          naver.maps.Event.addListener(map.value, 'idle', function() {
            loadBranchData();
          });
        });

});

  console.log("allBranches:===" + allBranches.value);
  



  
function showBranchOnMap(pos) {
  console.log("showBranchOnMap:==" + JSON.stringify(pos, null,2));
  const position = new naver.maps.LatLng(pos.latitude, pos.longitude);

  console.log("showBranchOnMap position:==" + position);

  map.value.setCenter(position);
  map.value.setZoom(17);

  openInfoWindow(pos);

}

function openInfoWindow(pos) {
  console.log("openInfoWindow:==" + JSON.stringify(pos, null,2));

  const index = allBranches.value.findIndex(b => b.coId === pos.coId);
  if (index !== -1) {
    infoWindows.value.forEach(iw => iw.close());
    infoWindows.value[index].open(map.value, markers.value[index]);
  }


}


const loadBranchData = async () => {
  if (!map.value) {
    console.warn('지도 또는 중심 좌표가 설정되지 않았습니다.')
    return
  }
  console.log("111");
  emit('branches-updated', visibleBranches.value);  // ★ 부모에게 전달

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
      coordinate: bounds.toString(), 
      coid : '',
    })

    

    const branches = response.data.data || []


    allBranches.value = branches.map(branch => {
      const branchPoint = new naver.maps.Point(branch.lat, branch.lng)
      const distance = map.value.getProjection().getDistance(coords.value, branchPoint)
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





/* “문화시설” 박스를 클릭했을 때 예시 */
function completeRegion(region) {
  /* 부모에게 지역 완성 이벤트 전달 */
  alert(`${region} 목록으로 이동합니다.`)
  emit('region-completed', region);
  //router.push({ path: '/map/placeList', query: { category } });
}


function searchByKeyword(event) {
  alert(`'${event.target.value}' 키워드로 검색합니다.`)
}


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

</script>

<style scoped>


.map_box2w9 {
  width: 90vw;
  height: 70vh;
  /* 기존에 사용하던 스타일 그대로 */
  position: fixed;
  top: 100px;
  overflow: hidden;
  border-radius: 8px;
  border: 1px solid #bbb;
}


.headerBox {
  width: 90vw;
  position: fixed;
  top:46px;
  left:16px;
}

.headerBox .area1{
  position: relative;
}

.headerBox .area1 .fa-angle-left{

}
.headerBox .titleBox {
  position: absolute;
  top:50%;
  left:50%;
  transform: translate(-50%,-50%);
}

.headerBox .titleBox a{
  font-size: 18px;
  font-weight: bold;
}

.headerBox .logoImg {
  margin-right: 10px;
  /*width: 16vw;  */
  min-width:100px;
  width: 100px;
  max-width:120px;
}

.headerBox .loca {
  border-radius: 10px;
  width: 60px;
  background-color: #FFF0E9;
  font-size: 12px;
  text-align: center;
  color: var(--color1);
}

.headerBox .menuBar {
  border-radius: 50%;
  width: 36px;
  height: 36px;
  line-height: 36px;
  background-color: var(--color1);
  text-align: center;
}


.headerBox .menuBar .fa-bars{
  color:#fff;

}

.flexType5-3 {
}

.notiBox {
  position: relative;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  line-height: 36px;
  background-color: var(--color6);
  text-align: center;
  margin-right: 10px;
}

.notiBox .notification i{
  /*background-image:var(--gradient1); */
  color:var(--color1);
  /* //border-radius: 50%;
  //width: 32px;
  //height: 32px;
  //line-height: 32px;
  //background-color: var(--color6);
  //text-align: center;
  //margin-right: 10px; */

}

.notiBox .new {
  box-sizing: content-box;
  border:2px solid #fff;
  position: absolute;
  top:-2px;
  right: -2px;
  background-color: red;
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

</style>
