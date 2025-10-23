<template>
  <div class="navBox">
    <div class="area area1 flexType3">
      <div class="navEach flexCol2" @click="goTo('/home')">
        <i class="fa-solid fa-house"></i>
        <p class="navCategory">홈</p>
      </div>
      <div class="navEach flexCol2">
        <i class="fa-solid fa-user-group"></i>
        <p class="navCategory">파파모임</p>
      </div>
      <div class="navEach flexCol2" @click="goTo('/map/landing')">
        <i class="fa-solid fa-map"></i>
        <p class="navCategory">파파지도</p>
      </div>
      <div class="navEach flexCol2" @click="goTo('/community')">
        <i class="fa-solid fa-comments"></i>
        <p class="navCategory">커뮤니티</p>
      </div>
      <div class="navEach flexCol2" @click="goTo('/mypage')">
        <i class="fa-solid fa-user"></i>
        <p class="navCategory">내정보</p>
      </div>
    </div>
  </div>
</template>

<script>

export default {
  name: 'NavComponent',
  methods: {
    goTo(path) {
      this.$router.push(path);
    }
  }
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>

.navBox {
  background-color: #fff;
  width: 100%;
  height: 80px;
  position: fixed;
  bottom:0px;
  left:0px;
  z-index: 9999;
   box-shadow: 0 -1px 6px rgba(0,0,0,.1);
}

.navBox .navEach {
  border-radius: 10px;
  padding:10px;
  width: 60px;
  height: 60px;
  color:#6c6c6c;
}


.navBox .navEach:first-child {
  color:#000;
  background-color: var(--color6);
  box-shadow: rgba(245,245,245,0.51);

}

.navBox .navEach.active {
  border-radius: 10px;
  padding:10px;
  background-color: var(--color6);
  width: 60px;
  height: 60px;
}

.navBox .navEach i  {
  color:var(--color1);
  margin-bottom: 10px;
}

.navBox .navEach .navCategory  {
  font-size: 12px;
  text-wrap: nowrap;
}

.headerBox img {
  margin-right: 20px;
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

.notiBox .notification {

  /* border-radius: 50%;
  //width: 32px;
  //height: 32px;
  //line-height: 32px;
  //background-color: var(--color6);
  //text-align: center;
  //margin-right: 10px;  */

}

.notiBox .new {
  border:2px solid #fff;
  position: absolute;
  top:2px;
  right: -2px;
  background-color: red;
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

</style>
