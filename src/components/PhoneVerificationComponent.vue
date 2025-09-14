<template>
  <div class="modal-overlay">
    <div class="modal-content">

      <div class="titleBox">
        <i class="fa-solid fa-xmark"></i>
        <p class="headTitle">본인인증</p>
      </div>
      <p class="title">휴대폰 정보를 입력해 주세요</p>
      <input
          ref="phoneInput"
          type="search"
          readonly
          :value="phoneNumber"
          placeholder="010-0000-0000"
          class="inputType80vw2"
      />
      <div class="forgotPwBox">
        <a href="#" class="forgotPw">본인 인증에 어려움이 있나요?</a>
      </div>
      <KeypadComponent v-model="phoneNumber" />
<!--      <div class="buttons">-->
<!--        <button @click="$emit('close')">취소</button>-->
<!--        <button @click="verifyPhone" :disabled="phoneNumber.length === 0">-->
<!--          확인-->
<!--        </button>-->
<!--      </div>-->
    </div>
  </div>
</template>

<script>
import KeypadComponent from './KeypadComponent.vue'

export default {
  components: { KeypadComponent },
  data() {
    return {
      phoneNumber: '',
    }
  },
  mounted() {
    // 컴포넌트가 마운트 된 후 input에 포커스 설정
    this.$refs.phoneInput.focus();
  },
  emits: ['close'],
  methods: {
    verifyPhone() {
      // 휴대폰 인증 로직 처리 (예: API 호출)

      // 인증 처리 후 모달 닫기
      alert(`인증 번호: ${this.phoneNumber} 처리 중...`)
      this.$emit('close')
    }
  }
}
</script>

<style scoped>

.titleBox {
  width: 90vw;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

.titleBox .headTitle {
  font-size: 18px;
  font-weight: 500;
}
.titleBox i {
  position: absolute;
  //top:20px;
  left:0px;
  font-size: 22px;
  //transform: translateX(-50%);
}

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
}

.modal-content {
  background: white;
  padding: 20px;
  width: 100vw;
  height: 100vh;
}

.modal-content .title {
  margin: 20px 0;
  font-size: 24px;
  font-weight: bold;
}

.forgotPwBox {
  display: flex;
  justify-content: center;
  padding-bottom: 60px;
  text-decoration: underline;
}

.modal-content .forgotPw {
  margin: 0 auto;

}

.modal-content .inputType80vw2 {
  margin-bottom: 20px;
}

</style>
