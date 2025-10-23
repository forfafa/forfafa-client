/* src/assets/js/map.js */
/* eslint-disable no-undef */   // <-- 임시로 정의되지 않은 변수를 허용(선택)  


import locationIcon from '@/assets/img/location.png'
import axios from 'axios';
import { ref, computed } from 'vue'

const map = ref(null)
const latitude = ref('')
const longitude = ref('')
const coords = ref('')
export const allBranches = ref([])
const markers = ref([]) 
const infoWindows = ref([])
const error = ref(null)
//const centerLatLng = ref(null)


export const visibleBranches = computed(() => {
  if (!map.value || allBranches.value.length === 0) return []
  const mapBounds = map.value.getBounds()
  return allBranches.value
    .filter(branch => {
      const point = new naver.maps.LatLng(branch.lat, branch.lng)
      return mapBounds.hasPoint(point)
    })
    .sort((a, b) => a.distance - b.distance)
})

/**
 * @param {string} containerId - map이 그려질 컨테이너의 id
 * @param {Object} [options]   - map 옵션
 * @returns {Promise<window.naver.maps.Map>}
 */
export const initMap = (containerId, {centerLatLng, zoom}) =>  {
  return new Promise((resolve, reject) => {
  // 1️⃣ Naver Maps API가 로드되지 않았다면 script 태그를 추가.
      const script = document.createElement('script');
      script.src   = 'https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=l8xzwekoyw&submodules=geocoder';
      script.async = true;
      script.defer = true;

      // 2️⃣  Attach callbacks
    script.onload = async () => {
      try {

        if(centerLatLng == undefined || centerLatLng.value == null) {
          console.log('centerLatLng is null');
          coords.value = await getCurrentLocation()
          latitude.value = coords.value.latitude
          longitude.value = coords.value.longitude

          centerLatLng = new naver.maps.LatLng(latitude.value, longitude.value)
          console.log('centerLatLng:' + centerLatLng);
        } 



        // 3️⃣  Create the map
        map.value = new naver.maps.Map(containerId, {
          center: centerLatLng,
          zoom,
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

          //const coords = getCurrentLocation()
          showBranchOnMap(coords.value);

          naver.maps.Event.addListener(map.value, 'idle', function() {
            loadBranchData();
          });
        });

        // 5️⃣  Resolve with the instance
        resolve(map.value);
      } catch (err) {
        reject(err);
      }
    };


      document.head.appendChild(script);

    });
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


export const loadBranchData = async () => {
  if (!map.value || !coords.value) {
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

