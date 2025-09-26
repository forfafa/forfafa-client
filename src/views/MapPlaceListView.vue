<template>
  <div class="map_wrapwui">
    <input type="hidden" name="code" :value="code" />
    <input type="hidden" name="state" :value="state" />
    <div class="areaWrap">
      <form @submit.prevent="handleLogin">
        <HeaderComponent />
        <div class="map_boxzzl">
          <MapPlacePieceComponent />
          <MapPlacePieceComponent />
          <MapPlacePieceComponent />

        </div>
        <!--        <div class="map_box2w9" id="mapArea">-->
        <!--          <div class="mag_boxatq">-->
        <!--            <input type="search" name="" id="" class="" placeholder="오늘은 어디로 갈까요?" >-->
        <!--            <i class="fa-solid fa-magnifying-glass"></i>-->
        <!--          </div>-->
        <!--          <div class="cat_boxatq flexType2">-->
        <!--            <div class="catBox flexType2">-->
        <!--              <i class="fa-solid fa-headphones"></i>-->
        <!--              <a href="#" class="category">놀이시설dd</a>-->
        <!--            </div>-->
        <!--            <div class="catBox flexType2">-->
        <!--              <i class="fa-regular fa-hospital"></i>-->
        <!--              <a href="#" class="category">병원</a>-->
        <!--            </div>-->
        <!--            <div class="catBox flexType2">-->
        <!--              <i class="fa-solid fa-gamepad"></i>-->
        <!--&lt;!&ndash;              <i class="fa-light fa-children"></i>&ndash;&gt;-->
        <!--              <a href="#" class="category">키즈카페</a>-->
        <!--            </div>-->
        <!--            <div class="catBox flexType2">-->
        <!--              <i class="fa-solid fa-utensils"></i>-->
        <!--              <a href="#" class="category">음식점</a>-->
        <!--            </div>-->
        <!--            <div class="catBox flexType2">-->
        <!--              <i class="fa-solid fa-headphones"></i>-->
        <!--              <a href="#" class="category">문화시설</a>-->
        <!--            </div>-->
        <!--          </div>-->
        <!--        </div>-->

        <NavComponent />
      </form>
    </div>
  </div>
</template>


<script>
import HeaderComponent from '@/components/HeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'
import MapPlacePieceComponent from '@/components/MapPlacePieceComponent.vue'

export default {
  components: {
    HeaderComponent,
    NavComponent,
    MapPlacePieceComponent
  },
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
    openModal() {
      this.showModal = true
      this.$router.push({ name: 'safetyMsg' });
    },
    addKid() {
      this.kids.push({});
    },
    removeKid(index) {
      if (this.kids.length > 1) {
        this.kids.splice(index, 1);
      }
    },
  },
}
</script>

<style scoped>

.map_boxzzl {
  width: 90vw;
  height: 70vh;
  position: fixed;
  top:100px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  scrollbar-height: none;

}

.map_box2w9 {
  width: 90vw;
  height: 70vh;
  position: fixed;
  top:100px;

  overflow: hidden;
}

#mapArea {
  background-color: #ececec;
}

.mag_boxatq {
  position: relative;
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
  //border:1px solid var(--color1);
  box-shadow: 1px 1px 2px #00000020;
  //border-width: 1px;
  //border-style: solid;
  //border-image: var(--gradient1) 1;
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