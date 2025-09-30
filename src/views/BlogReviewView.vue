<template>
  <div class="map_wrapwui">
    <input type="hidden" name="code" :value="code" />
    <input type="hidden" name="state" :value="state" />
    <div class="areaWrap">
      <form @submit.prevent="handleLogin">
        <MapHeaderComponent />
          <div class="blogReview_box2w9" id="blogReviewArea">
          </div>
        <NavComponent />
      </form>
    </div>
  </div>
</template>


<script >


import MapHeaderComponent from '@/components/MapHeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'

export default {
  components: {
    MapHeaderComponent,
    NavComponent
  },
  data() {
    return {
      code: '',
      state: '',
      password: '',
      error: '',
      showModal: false,
    }
  },
  methods: {
  },
}

</script>


<style scoped>

#blogReviewArea {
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

#blogReviewArea {
  background-color: #ececec;
}

.blogReview_box2w9 {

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