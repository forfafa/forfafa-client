<template>
  <div class="modal-overlay">
    <div :class="['modal-content', { 'slide-up': showModal }]">
<!--    <div class="modal-content flexCol">-->
      <div class="innerBox">
        <p class="title">안전한 포파파 이용을 위해 본인 인증을 진행할게요. </p>
        <p class="subTitle">건강한 커뮤니티 문화를 위해 본인 인증이 필요해요</p>
        <div class="imgBox">
          <img src="@/assets/src/community.png" alt="img" class="logoImg">
        </div>
        <button type="button" class="btnTypeMain" @click="goPhoneVerification">30초 만에 인증하기</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'safetyMsg',
  data() {
    return {
      showModal: false,
    }
  },
  methods: {
    goPhoneVerification() {
      this.$router.push({ name: 'smsVerify' });
    }
  }
}

</script>

<style scoped>
.modal-overlay {

  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  pointer-events: auto;
}

.modal-content {
  background: white;
  padding: 20px;
  border-radius: 20px 20px 0 0 ;
  width: 100vw;
  height: 60vh;
  pointer-events: auto;
  position: fixed;
  bottom:0;
}


.modal-content .innerBox{
  padding-top: 40px;
  width: 90vw;
  height: 60vh;
  pointer-events: auto;
  position: fixed;
  bottom:0;
}

.modal-content .title {
  width: 70vw;
  font-size: 22px;
  font-weight: bold;
}

.modal-content .subTitle {
  margin-top: 20px;
  width: 70vw;
  font-size: 16px;
}

.modal-content .subTitle .btnTypeMain {
  //margin: 0 10px;
}

.modal-content .imgBox{
  width: 90vw;
  display: flex;
  justify-content: center;
  padding-top:20px;
  padding-bottom: 40px;
}
.modal-content .logoImg {
  width: 120px;
  height: 120px;
}



input {
  width: 100%;
  height: 40px;
  font-size: 18px;
  margin-bottom: 15px;
  text-align: center;
}

.buttons {
  display: flex;
  justify-content: space-between;
}

.buttons button {
  width: 45%;
  height: 40px;
  font-size: 16px;
}
</style>
