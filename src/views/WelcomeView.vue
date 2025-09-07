<template>
  <div class="loca_wrapwui">
    <input type="hidden" name="code" :value="code" />
    <input type="hidden" name="state" :value="state" />
    <div class="areaWrap">
      <form @submit.prevent="handleLogin">
        <div class="welcome_boxfxp " >
          <p class="headTitle">가입완료</p>
        </div>
        <div class="welcome_boxe4z " type="button">
          <p class="msg msg1">가입이 완료 되었습니다.</p>
          <p class="msg msg2">마이페이지 에서 추가적인 정보 등록 시<br>
            더 다양한 서비스를 이용하실 수 있습니다.</p>
        </div>
        <div class="welcome_boxli6 flexCol">
          <div class="thumBox ">
            <div class="thum ">
              <img src="@/assets/src/category_1.png" alt="img">
              <p class="category">dd</p>
            </div>
            <div class="thum">
              <img src="@/assets/src/category_1.png" alt="img">
              <p class="category">dd</p>
            </div>
            <div class="thum">
              <img src="@/assets/src/category_1.png" alt="img">
              <p class="category">dd</p>
            </div>
            <div class="thum">
              <img src="@/assets/src/category_1.png" alt="img">
              <p class="category">dd</p>
            </div>
          </div>
          <div class="thumBox ">
            <div class="thum">
              <img src="@/assets/src/category_1.png" alt="img">
              <p class="category">dd</p>
            </div>
            <div class="thum">
              <img src="@/assets/src/category_1.png" alt="img">
              <p class="category">dd</p>
            </div>
            <div class="thum">
              <img src="@/assets/src/category_1.png" alt="img">
              <p class="category">dd</p>
            </div>
            <div class="thum">
              <img src="@/assets/src/category_1.png" alt="img">
              <p class="category">dd</p>
            </div>
          </div>
          <button type="button" class="btnTypeMain">포파파 즐기러 가기</button>
          <safetyMsg v-if="showModal" @close="closeModal" />
        </div>
      </form>
    </div>
  </div>
</template>


<script>
import safetyMsg from '@/components/SafetyMsgComponent.vue'

export default {
  components: { safetyMsg },
  data() {
    return {
      code: '',
      state: '',
      password: '',
      error: '',
      showModal: false
    }
  },
  created() {
    // this.$route.query를 통해 URL 쿼리 파라미터 접근 가능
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
    closeModal() {
      this.showModal = false
    },
    async handleLogin() {
      this.error = ''
      try {
        const response = await fetch('http://localhost:8080/api/login', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({username: this.username, password: this.password}),
        })

        if (!response.ok) {
          throw new Error('Invalid credentials')
        }

        const data = await response.json()
        localStorage.setItem('token', data.token)

        // 로그인 성공 시 다른 페이지로 이동
        this.$router.push('/dashboard')
      } catch (e) {
        this.error = e.message
      }
    },
  },
}
</script>

<style scoped>

*{
  margin: 0 auto;
}

.welcome_boxfxp {
  border:1px solid red;
  height: 120px;
  line-height: 120px;
  margin-top: 40px;

}

.welcome_boxfxp .headTitle {
  color:var(--color1);
  font-weight: bold;
  font-size: 22px;
  text-align: center;
}

.welcome_boxe4z {
  border:1px solid red;
  height: 120px;
  //line-height: 120px;
  //padding-bottom: 40px;

}

.welcome_boxe4z .msg{
  text-align: center;
}

.welcome_boxe4z .msg1{
  font-weight: bold;
  margin-top:  20px;
}

.welcome_boxe4z .msg2{
  width: 60vw;
  margin-top:  10px;
}

.welcome_boxli6 {
  border:1px solid green;
  width: 90vw;
}

.welcome_boxli6 .thumBox {
  //margin: 0 auto;
  margin-top: 20px;
  border:1px solid red ;
  border-radius: 10px;
  width: 90vw;
  height: 100px;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
}

.welcome_boxli6 .thum {
  border:1px solid red ;
  width: 60px;
  //margin-right: 10px;

}


.welcome_boxli6 .thum .category {
  border:1px solid red;
  text-align: center;
  //height: 32px;
  //line-height: 32px;
}

.welcome_boxli6 img {
  //display: none;
  border-radius: 10px;
  width: 60px;
  height: 60px;
  object-fit: contain;
  //margin-right: 40px;
  //margin-bottom: 40px;

}


.welcome_boxli6 img:last-child {
  margin-right: 0;
}

.welcome_boxli6 .btnTypeMain {

  position: fixed;
  bottom:20vh;
}


</style>
