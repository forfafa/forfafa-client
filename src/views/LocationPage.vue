<template>
  <div class="container">
    <h2 class="title">3. 지역 설정</h2>

    <!-- 현재 지역 표시 -->
    <div class="region-box">
      <span class="region-name">{{ regionName }}</span>
      <button class="reset-button" @click="resetRegion">지역 재설정</button>
    </div>

    <!-- 거리 슬라이더 -->
    <div class="slider-section">
      <span class="slider-label">가까운 거리</span>
      <input
        type="range"
        min="1"
        max="10"
        v-model="radius"
        @input="updateCircle"
        class="slider"
      />
      <span class="slider-label">먼 거리</span>
    </div>

    <!-- 지도 영역 -->
    <div id="map" class="map-area"></div>

    <!-- 완료 버튼 -->
    <button class="complete-button" @click="completeRegion">
      📍 지역 설정 완료
    </button>
  </div>
</template>

<script setup>
/* global naver */

import { ref, onMounted, computed, defineProps, defineEmits } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  region: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['reset-region'])

const router = useRouter()
const radius = ref(5)

let map = null
let marker = null
let circle = null

const regionName = computed(() => {
  return props.region ? props.region.name : '지역을 선택해주세요.';
});


onMounted(() => {
  let center;
  if (props.region && props.region.coords) {
    // x: longitude, y: latitude
    center = new naver.maps.LatLng(props.region.coords.y, props.region.coords.x);
  } else {
    // 기본 위치 (네이버 그린팩토리)
    center = new naver.maps.LatLng(37.3595704, 127.105399);
  }

  map = new naver.maps.Map('map', {
    center: center,
    zoom: 15,
    mapTypeId: naver.maps.MapTypeId.NORMAL
  })

  marker = new naver.maps.Marker({
    position: center,
    map,
  })

  drawCircle()
})

function drawCircle() {
  if (circle) circle.setMap(null)

  circle = new naver.maps.Circle({
    map,
    center: marker.getPosition(),
    radius: radius.value * 100, // 반경(m)
    strokeColor: '#ff9800',
    strokeOpacity: 0.8,
    strokeWeight: 2,
    fillColor: '#ff9800',
    fillOpacity: 0.3,
  })
}

function updateCircle() {
  drawCircle()
}

function resetRegion() {
  emit('reset-region');
}

function completeRegion() {
  alert(`반경 ${radius.value * 100}m로 지역 설정 완료!`)
  router.push('/infoChild')
}





// -------------------------------------------------------------------------------------------------------------------
/* 
var map = new naver.maps.Map('map', {
    center: new naver.maps.LatLng(37.5666805, 126.9784147),
    zoom: 10,
    mapTypeId: naver.maps.MapTypeId.NORMAL
});

var infowindow = new naver.maps.InfoWindow();

function onSuccessGeolocation(position) {
    var location = new naver.maps.LatLng(position.coords.latitude,
                                         position.coords.longitude);

    map.setCenter(location); // 얻은 좌표를 지도의 중심으로 설정합니다.
    map.setZoom(10); // 지도의 줌 레벨을 변경합니다.

    infowindow.setContent('<div style="padding:20px;">' + 'geolocation.getCurrentPosition() 위치' + '</div>');

    infowindow.open(map, location);
    console.log('Coordinates: ' + location.toString());
}

function onErrorGeolocation() {
    var center = map.getCenter();

    infowindow.setContent('<div style="padding:20px;">' +
        '<h5 style="margin-bottom:5px;color:#f00;">Geolocation failed!</h5>'+ "latitude: "+ center.lat() +"<br />longitude: "+ center.lng() +'</div>');

    infowindow.open(map, center);
}

$(window).on("load", function() {
    if (navigator.geolocation) {
        //
        // * navigator.geolocation 은 Chrome 50 버젼 이후로 HTTP 환경에서 사용이 Deprecate 되어 HTTPS 환경에서만 사용 가능 합니다.
        // * http://localhost 에서는 사용이 가능하며, 테스트 목적으로, Chrome 의 바로가기를 만들어서 아래와 같이 설정하면 접속은 가능합니다.
        // * chrome.exe --unsafely-treat-insecure-origin-as-secure="http://example.com"
        // 
        navigator.geolocation.getCurrentPosition(onSuccessGeolocation, onErrorGeolocation);
    } else {
        var center = map.getCenter();
        infowindow.setContent('<div style="padding:20px;"><h5 style="margin-bottom:5px;color:#f00;">Geolocation not supported</h5></div>');
        infowindow.open(map, center);
    }
});

*/
// -------------------------------------------------------------------------------------------------------------------
</script>



<style scoped>

.region-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fff3e0;
  border: 1px solid #ffcc80;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.region-name {
  font-weight: bold;
  font-size: 1rem;
}

.reset-button {
  background-color: #ff9800;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
}
.reset-button:hover {
  background-color: #e68900;
}

.slider-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}
.slider-label {
  font-size: 0.9rem;
  color: #666;
}
.slider {
  flex-grow: 1;
  margin: 0 10px;
}

.map-area {
  width: 100%;
  height: 300px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #bbb;
  margin-bottom: 24px;
}

.complete-button {
  width: 100%;
  padding: 14px;
  background-color: #ff9800;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1.1em;
  cursor: pointer;
}
.complete-button:hover {
  background-color: #e68900;
}
</style>