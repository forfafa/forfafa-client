<template>
  <HeaderComponent />
  <div class="map_wrapwui">
    <div class="areaWrap">
      <!-- 대표 이미지 -->
      <div class="thum_boxdzu">
        <img  v-if="mainInfo.mainImg" :src="require(`@/assets/img/store/${mainInfo.mainImg}`)"  :alt="mainInfo.corpNm" width="100%" height="200" />
      </div>

      <div class="cat_box40c flexType3">
        <a href="#" class="menu">홈</a>
        <a href="#" class="menu">블로그 리뷰</a>
        <a href="#" class="menu">리뷰</a>
      </div>
      <div class="infoBox infoBox1 flexType4">
        <div class="left">
          <img src="@/assets/img/category_1.png" alt="">
        </div>

        <!-- 기본 정보 start-->
        <div class="right flexCol">
          <div class="line line1 flexType2">
            <i class="fa-solid fa-star mr10"></i>
            <p class="rate">{{mainInfo.rating}} ({{ mainInfo.reviewCount }}개의 리뷰)</p>
          </div>
          <div class="line line2">
            <p class="locaName">{{ mainInfo.corpNm }}</p>
          </div>
          <div class="line line3 flexType4">
            <i class="fa-solid fa-location-dot"></i>
            <p class="add">{{ mainInfo.addr }}</p>
          </div>
          <div class="line line4 flexType2">
            <i class="fa-solid fa-phone-volume"></i>
            <a :href="`tel:${mainInfo.tel}`">{{ mainInfo.tel }}</a>
          </div>
        </div>
        <!-- 기본 정보 end -->
      </div>
      <div class="infoBox infoBox2 flexType3">
        <div class="left flexType2">
          <p class="title">운영시간</p>
          <a href="">매일 16:00 - 03:50</a>
        </div>
        <div class="right">
          <i class="fa-solid fa-angle-down"></i>
        </div>
      </div>
      <div class="infoBox infoBox3">
        <div class="upside flexType2">
          <i class="fa-solid fa-volume-low"></i>
          <p class="tip">파파 꿀팁</p>
        </div>
        <p class="intro">{{mainInfo.shortDesc}}</p>
      </div>
      
      <div class="infoBox infoBox4">
        <swiper :slides-per-view="4" navigation pagination>
          <swiper-slide v-for="f in mappedFacilities" :key="f.facilityId">
            <div class="facility">
              <div  :class="f.facilityYn === 'Y' ? 'faOn' : 'faBack'">
                <i class="fa-solid fa-circle-check checkIcon1"></i>
                <div class="flexCol2">
                  <i :class="f.icon"></i>
                  <p class="text">{{ f.facilityNm }}</p>
                </div>
              </div>
            </div>
          </swiper-slide>
        </swiper>
      </div>
    </div>
  </div>
   <NavComponent />
</template>


<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';
import HeaderComponent from '@/components/HeaderComponent.vue';
import NavComponent from '@/components/NavComponent.vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const route = useRoute();
const corpInfo = ref({});
const loading = ref(true);
const error = ref(null);

/* 3. 시설별 아이콘 매핑(필요 시 수정) */


const iconMap = {
  'fac01': 'fa-solid fa-car',
  'fac02': 'fa-solid fa-wifi',
  'fac03': 'fa-solid fa-baby',
  // 추가 시설이 있으면 여기에 넣기
};

const mainInfo = ref([]);
const reviews  = ref([]);

/* 4. 시설 정보 로드 함수 */
const facilities = ref([]);
const mappedFacilities = ref([]);


const loadCorpInfo = async (fcode) => {
  console.log("fcode :=" + fcode);
  try {
    const base = process.env.VUE_APP_API_BASE_URL || 'http://localhost:8080';
    const response = await axios.post(base + '/api/map/getCorpInfo', {
      coid: fcode,
      latitude: '',
      longitude: '',
      coordinate: '',
    });
    corpInfo.value = response.data.data || {};
    
    console.log("corpInfo :===" + JSON.stringify(corpInfo.value, null, 2));
  

    
    mainInfo.value = corpInfo.value[0] || [];
    reviews.value = corpInfo.value[0]?.reviews || [];
    facilities.value = corpInfo.value[0]?.facility || [];
    mappedFacilities.value = facilities.value.map(fac => {
      return {
        ...fac,
        icon: iconMap[fac.facilityId] || 'fa-solid fa-question' // 매핑 없으면 기본 아이콘
      };
    });

console.log("mappedFacilities :===", mappedFacilities.value);

  } catch (e) {
    console.error('지점 데이터 로딩 실패:', e);
    error.value = '데이터를 불러오는 중 오류가 발생했습니다.';
  } finally {
    loading.value = false;
  }
};



//const callPhone = (number) => {
//  window.location.href = "tel:" + number;
//};

onMounted(() => {
  const coId = route.query.coId;
  if (coId) {
    loadCorpInfo(coId);
  }
});
</script>




<style scoped>

.map_wrapwui {
  width: 100vw;
  margin-left: -16px;
}

.map_box2ck {
  width: 100vw;
  height: 70vh;
  position: fixed;
  top:100px;

  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}


.thum_boxdzu {
  width: 100vw;
  height: 20vh;
  overflow: hidden;

}
.thum_boxdzu img {
  width: 100vw;
  height: 20vh;
  object-fit: cover;

}

.cat_box40c {
  margin: 0 auto;
  width: 90vw;
  height: 42px;
  background-color: #ececec21;

}

.cat_box40c .menu {
  padding: 0 20px;

}

.cat_box40c .menu.active {
  color:var(--color1);
}

.infoBox {
  margin: 0 auto;
  margin-bottom: 10px;
}

.infoBox1 {
  border-radius: 10px;
  background-color: #ececec60;
  width: 90vw;
  height: auto;
}

.infoBox1 .left {
  margin: 0 20px;
  margin-top: 30px;
  border-radius: 10px;
  width: 60px;
  height: 60px;
  overflow: hidden;

}

.infoBox1 .left img {
  width: 60px;
  height: 60px;
  object-fit: cover;
}

.infoBox1 .right {
  padding: 10px 0;
}
/*right area start*/
.infoBox1 .right .line {
  margin-bottom: 5px;
}

.infoBox1 .line1 {
  color:#5c5c5c;
  font-size: 12px;
}

.infoBox1 .right .line4 i,
.infoBox1 .right .line3 i,
.infoBox1 .right .line1 i{
  color: var(--color1);
  font-size: 12px;

}

.infoBox1 .right .rate {
  font-size: 12px;

}

.infoBox1 .right .line2 .locaName {
  font-weight: 500;
}

.infoBox1 .right .line3  {
  width: 220px;
  height: 42px;
  overflow: hidden;

}

.infoBox1 .right .line3 i {
  padding-top: 4px;

}

.infoBox1 .right .line4 {
  width: 220px;
  height: 24px;
  overflow: hidden;

}

.infoBox1 .right .line3 i,
.infoBox1 .right .line4 i {
  margin-right: 10px;
}

.infoBox1 .right .line3 .add,
.infoBox1 .right .line4 .ctc {
  color:#5c5c5c;
  font-size: 12px;
  text-wrap: wrap;

}

.infoBox2 {
  border-radius: 10px;
  background-color: #ececec60;
  width: 90vw;
  height: auto;
  padding: 10px 0 10px 20px;

}

.infoBox2 .right i{
  margin-right: 20px;
}

.infoBox2 .title {
  width: 60px;
  margin-right: 20px;
  color:#5c5c5c;
}

.infoBox3 {
  background-color: var(--color1-3);
  border-radius: 10px;
  width: 90vw;
  height: auto;
  min-height: 80px;
  color:#5c5c5c;

}

.infoBox3 .upside {
  padding-top: 10px;
}

.infoBox3 .upside i {
  margin-left: 20px;
  margin-right: 10px;
  color: var(--color1);
}

.infoBox3 .upside .tip {
  font-weight: bold;
  color: var(--color1);
}

.infoBox4 {
  width: 90vw;
  height: auto;

}

.infoBox3 .intro {
  padding: 10px 20px;
  text-wrap: wrap;

}


.infoBox4 .facility {
  margin-right: 10px;
  width: 60px;
  height: 60px;
  position: relative;

}


.infoBox4 .facility .faBack {
  border:1px solid #ececec;
  border-radius: 5px;
  position: absolute;
  top:0px;
  left:0px;
  width: 60px;
  height: 60px;
  z-index: 50;
}

.infoBox4 .facility .faOn {
  display: block;
  border:1px solid var(--color1);
  border-radius: 5px;
  position: absolute;
  top:0px;
  left:0px;
  width: 60px;
  height: 60px;
  z-index: 60;
}

.infoBox4 .facility .faBack .checkIcon1 {
  position: absolute;
  top:4px;
  left:4px;
  color:#ccc;
  font-size: 14px;
  z-index: 50;
}



.infoBox4 .facility .faOn .checkIcon2 {
  position: absolute;
  top:4px;
  left:4px;
  color:var(--color1);
  font-size: 14px;
  z-index: 60;
}

.infoBox4 .facility .flexCol2 {
  margin-top: 14px;
}

.infoBox4 .facility .faBack i{
  color:#ccc;
  z-index: 60;
  z-index: 50;
  margin-bottom: 5px;
}

.infoBox4 .facility .faOn i{
  color:var(--color1);
  z-index: 60;
  margin-bottom: 5px;
}

.infoBox4 .facility .faBack .text{
  font-size: 12px;
  color:#ccc;
  z-index: 50;

}


.infoBox4 .facility .faOn .text{
  font-size: 12px;
  color:var(--color1);
  z-index: 60;

}


/* style */
.swiper { width: 100%; }
.swiper-slide { flex: 1 0 25%; }


</style>