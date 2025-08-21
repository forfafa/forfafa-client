<template>
  <div id="app">
    <div class="designGuide">

    <!-- 로그인 폼 직접 삽입 -->
<!--    <LoginForm />-->

    <!-- 또는 라우터 이용 시 -->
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
}

a {
  color:inherit;
  text-decoration:none;
  cursor:pointer;
}

i, button {
  cursor:pointer;

}


:root {
  --color1: #FF6B00;
  --color2: #19CD1F;
  --color3: #43B747;
  --color4: #42b983;
  --color5: #42b98341;
  --babyColor1:#b0ddc241;
  --bgColor1: #F9F9F9;
  --bgColor2: #F3F3F3;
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
  border:1px solid red;
  width:100vw;
  height:100vh;
  position:relative;
}

/* .designGuide {
  border:1px solid green;
  margin:46px 16px;
  width:100%;
  height:100%;
} */

.designGuide {
  position:relative;
}

.designGuide .guide1 {
  border:1px solid blue;
  width:100vw;
  height:46px;
  position:absolute;
  top:100px;
  left:0;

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

.flexType5 {
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
}

.flexType6 {
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
}

.flexCol {
  display: flex;
  flex-flow: column;
  justify-content: flex-start;
  align-items: flex-start;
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
  width:80vw !important;
  height:44px;
  line-height: 28px;
  font-size:16px;
}

</style>
