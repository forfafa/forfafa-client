<template>
  <div class="headerBox">
    <div class="area area1 flexType3">
      <div class="flexType2">
        <i class="fa-solid fa-angle-left"></i>
      </div>
      <div class="titleBox">
        <a href="#">육아지도</a>
      </div>
      <div class="flexType5-3">
        <div class="notiBox" type="button">
          <a href="#" class="notification">
            <i class="fa-solid fa-bell"></i>
          </a>
          <p class="new"></p>
        </div>
        <a href="#" class="menuBar" >
          <i class="fa-solid fa-bars"></i>
        </a>
      </div>
    </div>
  </div>
</template>

<script>

export default {
  name: 'HeaderComponent',
}
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>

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
