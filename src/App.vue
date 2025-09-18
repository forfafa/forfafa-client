<template>
  <div id="app">
    <div class="container">
      <div class="guide1"></div>
      <div class="guide2"></div>
      <div class="guide3"></div>
      <div class="guide4"></div>

      <router-view></router-view>
    </div>
  </div>
</template>

<script>
// import LoginForm from './components/LoginForm.vue'

export default {
  name: 'App',
  components: {
    // LoginForm
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing:border-box;
  font-family:"Noto Sans";
  font-size: 16px;
  text-wrap: nowrap;
}

a {
  color:inherit;
  text-decoration:none;
  cursor:pointer;
}

i, button {
  cursor:pointer;

}

.must{
  border-radius: 50%;
  width: 8px;
  height: 8px;
  background-color:red;
}


.notmust{
  border-radius: 50%;
  width: 8px;
  height: 8px;
  background-color:#ececec;
}


:root {
  --color1: #FF6B00;
  --color1-1: #FF6B0020;
  --color1-2: #FF6B0060;
  --color2: #19CD1F;
  --color3: #43B747;
  --color4: #42b983;
  --color5: #42b98341;
  --color6: #FFF0E9;
  --babyColor1:#b0ddc241;
  --bgColor1: #F9F9F9;
  --bgColor2: #F3F3F3;
  --grayColor1: #848f9a;
  --gradient1: linear-gradient(
      to bottom right,
      #FF6B00 10%,
      #EE3320 70%
  );
  --gradient2: linear-gradient(
      to bottom right,
      #65f16a 10%,
      #3ae041 70%
  );
  --gradient3: linear-gradient(
      to bottom right,
      #ececec21 10%,
      #C1C1C181 70%
  );
}


#app {
  //border:1px solid red;
  //width:100vw;
  //height:100vh;
  position:relative;
  width: 100vw;
  height: 100vh;
}

.container {
  border:1px solid teal;
  padding: 0px 16px;
  height: 100%;
  box-sizing: border-box;
}


.designGuide {
  position:relative;
  border:1px solid blue;
  padding: 46px 16px;
  height: 100vh;
  box-sizing: border-box;
  //width: 100vw;
  //height: 100vh;
  //margin:46px 16px;
}


.designGuide .guide1 {
  border:1px solid #FA181861;
  width:100vw;
  height:46px;
  position:absolute;
  top:0px;
  left:0;
  z-index: 100;

}

.designGuide .guide2 {
  border:1px solid #FA181861;
  width:100vw;
  height:46px;
  position:absolute;
  bottom:0px;
  left:0;
  z-index: 100;

}

.designGuide .guide3 {
  border:1px solid #FA181861;
  width:16px;
  height:100vh;
  position:absolute;
  top:0px;
  left:0;
  z-index: 100;

}

.designGuide .guide4 {
  border:1px solid #FA181861;
  width:16px;
  height:100vh;
  position:absolute;
  top:0px;
  right:0;
  z-index: 100;

}

.guide2 {

}
.guide3 {

}
.guide4 {

}


/* flexType1 -------------------------------- */

.fontType1 {
  font-family: "Gmarket Sans";
}

.fontType2 {
  font-family:"Noto Sans";
}

.flexType1 {
  display: flex;
  justify-content: center;
  align-items: center;
}

.flexType2 {
  display: flex;
  justify-content: flex-start;
  align-items: center;
}

.flexType3 {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.flexType4 {
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
}

.flexType4-1 {
  display: flex;
  justify-content: flex-start;
  align-items: flex-end;
}

.flexType5-1 {
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
}

.flexType5-2 {
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
}

.flexType5-3 {
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.flexCol {
  display: flex;
  flex-flow: column;
  justify-content: flex-start;
  align-items: flex-start;
}

.flexCol2 {
  display: flex;
  flex-flow: column;
  justify-content: center;
  align-items: center;
}

.flexStart {
  display: flex;
  justify-content: flex-start;
  align-items: center;
}

.ml20 {
  margin-left: 20px;
}

.ml40 {
  margin-left: 40px;
}

.mr10 {
  margin-right: 10px;
}

.mr20 {
  margin-right: 20px;
}

.mb10 {
  margin-bottom: 10px;
}

.mb40 {
  margin-bottom: 40px;
}

.btnType1 {
  border: 1px solid #ccc;
  background-color: #fff;
  border-radius: 5px;
  min-width: 80px;
  width: auto;
  height: 32px;
  line-height: 32px;
  padding: 0px 24px;
  font-size: 16px;
  text-align: center;
  color:#303030;

}

.btnType2 {
  border: 1px solid var(--color1);
  background-image: var(--main-gradient);
  color:#000;
  border-radius: 5px;
  min-width: 80px;
  width: auto;
  height: 32px;
  line-height: 32px;
  padding: 0px 24px;
  font-size: 16px;
  text-align: center;

}


.btnType3 {
  border: 1px solid #ccc;
  background-color: #fff;
  border-radius: 5px;
  width: auto;
  height: 22px;
  line-height: 22px;
  padding: 0px 5px;
  font-size: 16px;
  text-align: center;
  color:#303030;

}

.btnType3-1 {
  border: 1px solid #ececec;
  background-color: #ececec;
  border-radius: 5px;
  width: auto;
  height: 22px;
  line-height: 22px;
  padding: 0px 5px;
  font-size: 14px;
  text-align: center;
  color:#303030;

}


.btnType3-2 {
  border: 1px solid #ececec;
  background-color: #ececec;
  border-radius: 5px;
  width: auto;
  height: 32px;
  line-height: 32px;
  padding: 0px 10px;
  font-size: 14px;
  text-align: center;
  color:#303030;

}


.btnType4 {
  border: 1px solid var(--color1);
  background-image: var(--main-gradient);
  color:#000;
  border-radius: 5px;
  width: auto;
  height: 22px;
  line-height: 22px;
  padding: 0px 5px;
  font-size: 14px;
  text-align: center;

}


.btnTypeMain {
  border: none;
  background-image: var(--gradient1);
  color:#fff;
  border-radius: 10px;
  width: 90vw;
  height: 50px;
  line-height: 44px;
  font-size: 16px;
  text-align: center;

}


.btnType260 {
  text-align:center;
  border:none;
  background-color: #fff;
  border-radius:20px;
  width:80vw !important;
  height:44px;
  line-height: 28px;
  font-size:16px;
}



.inputType260 {
  text-align:center;
  border:1px solid #ccc;
  background-color: #fff;
  border-radius:20px;
  width:80vw !important;
  height:44px;
  line-height: 28px;
  font-size:16px;
}

.inputType80vw {
  text-align:center;
  border:1px solid #ccc;
  background-color: #fff;
  border-radius:20px;
  width:80vw ;
  height:44px;
  line-height: 28px;
  font-size:16px;
}

.inputType80vw2 {
  text-align:center;
  border:1px solid #ccc;
  border-radius:5px;
  background-color: #fff;
  width:90vw ;
  height:50px;
  line-height: 28px;
  font-size:16px;
}

</style>
