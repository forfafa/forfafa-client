<template>
  <div class="map_wrapwui">
    <input type="hidden" name="code" :value="code" />
    <input type="hidden" name="state" :value="state" />
    <div class="areaWrap">
      <form @submit.prevent="handleLogin">
        <MapHeaderComponent />
        <div class="map_box2ck" id="mapArea">
          <div class="thum_boxdzu">
            <img src="@/assets/img/category_1.png" alt="img">
          </div>
          <div class="cat_box40c flexType3">
            <a href="#" class="menu">홈</a>
            <a href="#" class="menu">블로그 리뷰</a>
            <a href="#" class="menu">리뷰</a>
          </div>
          <div class="infoBox infoBox1 flexType4">
            <div class="left ">
              <img src="@/assets/img/category_1.png" alt="">
            </div>
            <div class="right flexCol">
              <div class="line line1 flexType2">
                <i class="fa-solid fa-star mr10"></i>
                <p class="rate">4.8 (3개의 리뷰)</p>

              </div>
              <div class="line line2">
                <p class="locaName">일산 키즈카페</p>
              </div>
              <div class="line line3 flexType4">
                <i class="fa-solid fa-location-dot"></i>
                <p class="add">경기 고양시 경기 고양시 경기 고양시 경기 고양시 경기 고양시 경기 고양시 </p>

              </div>
              <div class="line line4 flexType2">
                <i class="fa-solid fa-phone-volume"></i>
                <a href="#" class="ctc" @click="callPhone(val)">{{'050-1234-1234'}}</a>

              </div>
            </div>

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
            <p class="intro">자연 속에서 가족과 함께 캠핑을 즐기는 소모임
              입니다. 텐트 설치부터 캠프파이어까지 다양한 야외활동을
              통해 소중한 추억을 만들어보세요.</p>

          </div>
          <div class="infoBox infoBox4 flexType2">
            <swiper :slides-per-view="1" navigation pagination>
            <swiper-slide v-for="(facility, index) in facilities" :key="index">

              <div class="facility">
                <div class="faBack">
                  <i class="fa-solid fa-circle-check checkIcon1"></i>
                  <div class="flexCol2">
                    <i :class="facility.icon"></i>
                    <p class="text">{{ facility.text }}</p>
                  </div>
                </div>
                <div class="faOn">
                  <i class="fa-solid fa-circle-check checkIcon2"></i>
                  <div class="flexCol2">
                    <i :class="facility.icon"></i>
                    <p class="text">{{ facility.text }}</p>
                  </div>
                </div>
              </div>
<!--            <div class="facility">-->
<!--              <div class="faBack">-->
<!--                <i class="fa-solid fa-circle-check checkIcon1"></i>-->
<!--                <div class="flexCol2">-->
<!--                  <i class="fa-solid fa-car"></i>-->
<!--                  <p class="text">주차</p>-->
<!--                </div>-->
<!--              </div>-->
<!--              <div class="faOn">-->
<!--                <i class="fa-solid fa-circle-check checkIcon2"></i>-->
<!--                <div class="flexCol2">-->
<!--                  <i class="fa-solid fa-car"></i>-->
<!--                  <p class="text">주차</p>-->
<!--                </div>-->
<!--              </div>-->
<!--            </div>-->
<!--            <div class="facility">-->
<!--              <div class="faBack">-->
<!--                <i class="fa-solid fa-circle-check checkIcon1"></i>-->
<!--                <div class="flexCol2">-->
<!--                  <i class="fa-solid fa-chair"></i>-->
<!--                  <p class="text">아기의자</p>-->
<!--                </div>-->
<!--              </div>-->
<!--              <div class="faOn">-->
<!--                <i class="fa-solid fa-circle-check checkIcon2"></i>-->
<!--                <div class="flexCol2">-->
<!--                  <i class="fa-solid fa-chair"></i>-->
<!--                  <p class="text">아기의자</p>-->
<!--                </div>-->
<!--              </div>-->
<!--            </div>-->
<!--            <div class="facility">-->
<!--              <div class="faBack">-->
<!--                <i class="fa-solid fa-circle-check checkIcon1"></i>-->
<!--                <div class="flexCol2">-->
<!--                  <i class="fa-solid fa-blender-phone"></i>-->
<!--                  <p class="text">수유실</p>-->
<!--                </div>-->
<!--              </div>-->
<!--              <div class="faOn">-->
<!--                <i class="fa-solid fa-circle-check checkIcon2"></i>-->
<!--                <div class="flexCol2">-->
<!--                  <i class="fa-solid fa-blender-phone"></i>-->
<!--                  <p class="text">수유실</p>-->
<!--                </div>-->
<!--              </div>-->
<!--            </div>-->
<!--            <div class="facility">-->
<!--              <div class="faBack">-->
<!--                <i class="fa-solid fa-circle-check checkIcon1"></i>-->
<!--                <div class="flexCol2">-->
<!--                  <i class="fa-solid fa-baby"></i>-->
<!--                  <p class="text">기저귀</p>-->
<!--                </div>-->
<!--              </div>-->
<!--              <div class="faOn">-->
<!--                <i class="fa-solid fa-circle-check checkIcon2"></i>-->
<!--                <div class="flexCol2">-->
<!--                  <i class="fa-solid fa-baby"></i>-->
<!--                  <p class="text">기저귀</p>-->
<!--                </div>-->
<!--              </div>-->
<!--            </div>-->
<!--            <div class="facility">-->
<!--              <div class="faBack">-->
<!--                <i class="fa-solid fa-circle-check checkIcon1"></i>-->
<!--                <div class="flexCol2">-->
<!--                  <i class="fa-solid fa-otter"></i>-->
<!--                  <p class="text">놀이시설</p>-->
<!--                </div>-->
<!--              </div>-->
<!--              <div class="faOn">-->
<!--                <i class="fa-solid fa-circle-check checkIcon2"></i>-->
<!--                <div class="flexCol2">-->
<!--                  <i class="fa-solid fa-otter"></i>-->
<!--                  <p class="text">놀이시설</p>-->
<!--                </div>-->
<!--              </div>-->
<!--            </div>-->
<!--            <div class="facility">-->
<!--              <i class="fa-solid fa-circle-check checkIcon"></i>-->
<!--              <div class="flexCol2">-->
<!--                <i class="fa-solid fa-car"></i>-->
<!--                <p class="text">주차</p>-->
<!--              </div>-->
<!--            </div>-->
<!--            <div class="facility">-->
<!--              <i class="fa-solid fa-circle-check checkIcon"></i>-->
<!--              <div class="flexCol2">-->
<!--                <i class="fa-solid fa-car"></i>-->
<!--                <p class="text">주차</p>-->
<!--              </div>-->
<!--            </div>-->

            </swiper-slide>
            </swiper>
          </div>
        </div>

        <NavComponent />
      </form>
    </div>
  </div>
</template>


<script>
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import MapHeaderComponent from '@/components/MapHeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'

export default {
  components: {
    Swiper,
    SwiperSlide,
    MapHeaderComponent,
    NavComponent },
  data() {
    return {
      code: '',
      state: '',
      password: '',
      error: '',
      showModal: false,
      kids: [
        {}
      ],
      facilities: [
        { icon: 'fa-solid fa-car', text: '주차' },
        { icon: 'fa-solid fa-wifi', text: '와이파이' },
        { icon: 'fa-solid fa-baby', text: '유아용품' }
        // 필요에 따라 추가
      ]
    }
  },
  props: {
    val: {
      type: String,
      required: true
    }
  },
  created() {
    this.code = this.$route.query.code;
    this.state = this.$route.query.state;

    // 여기서 받은 code로 서버에 토큰 요청 등 추가 작업 가능
    if (this.code) {
      // 예: API 호출하여 토큰 교환 등 처리
      console.log('인증 코드:', this.code);
    }
  },
  methods: {
    callPhone(number) {
      window.location.href = "tel:" + number;
    },
  },
}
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
  display: none;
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


</style>