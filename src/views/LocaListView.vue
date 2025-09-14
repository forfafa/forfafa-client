<template>
  <div class="loca_wrapwui">
    <input type="hidden" name="code" :value="code" />
    <input type="hidden" name="state" :value="state" />
    <div class="areaWrap">
      <form @submit.prevent="handleLogin">
        <div class="loca_boxfxp flexType2 inputType80vw" >
          <i class="fa-solid fa-angle-left"></i>
          <input type="search" placeholder="Search by neighborhood" class="">
        </div>
        <div class="loca_boxe4z inputType80vw flexType1" type="button">
          <button type="button" class="">
            <i class="fa-solid fa-location-crosshairs mr10"></i>근처 동네로 찾기
          </button>
        </div>
        <div class="loca_boxli6 flexCol">
          <p class="msg">근처 동네</p>
          <a href="#" class="locaList" @click.prevent="openModal">경기도 고양시 일산동구 백석동</a>
          <a href="#" class="locaList" @click.prevent="openModal">경기도 고양시 일산동구 백석동</a>
          <a href="#" class="locaList" @click.prevent="openModal">경기도 고양시 일산동구 백석동</a>
          <a href="#" class="locaList" @click.prevent="openModal">경기도 고양시 일산동구 백석동</a>
          <a href="#" class="locaList" @click.prevent="openModal">경기도 고양시 일산동구 백석동</a>

          <a href="#" class="locaList" @click.prevent="openModal">경기도 고양시 일산동구 백석동</a>
          <a href="#" class="locaList" @click.prevent="openModal">경기도 고양시 일산동구 백석동</a>
          <a href="#" class="locaList" @click.prevent="openModal">경기도 고양시 일산동구 백석동</a>
          <a href="#" class="locaList" @click.prevent="openModal">경기도 고양시 일산동구 백석동</a>
          <a href="#" class="locaList" @click.prevent="openModal">경기도 고양시 일산동구 백석동</a>

<!--          <PhoneVerificationModal v-if="showModal" @close="closeModal" />-->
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

.loca_wrapwui {
  border:1px solid pink;
  //min-width:90%;
  //padding: 10px 10px 0 10px;
}

.loca_boxfxp {
  //min-width:90vw;
  border:none;
  border-radius: 5px;
  background-color: #ececec41;
}

.loca_boxfxp i {
  padding: 0 20px;
  color:#5c5c5c;
}

.loca_boxfxp input {
  min-width:90vw;
  border:none;
  background-color: transparent;
}

.loca_boxe4z {
  margin: 10px 0;
  border:none;
  border-radius: 10px;
  width: 100%;
  //min-width:90vw;
  position: relative;

}

.loca_boxe4z i {
  color:#fff;
  //padding: 0 20px;
  //position: absolute;
  //top:50%;
  //transform: translateY(-50%);
  //left:25%;
}

.loca_boxe4z button {
  border:none;
  background-image: var(--gradient1);
  //margin: 0 10px;
  border-radius: 10px;
  width: 100%;
  height: 38px;
  //max-width: 80vw;
  color:#fff;
}

.loca_boxli6 .msg {
  font-weight: bold;
  font-size: 14px;
  padding-top: 10px;
  padding-bottom: 20px;
}

.loca_boxli6 .locaList {
  min-width: 90vw;
  min-height: 50px;
  height: 50px;
  line-height: 50px;

}



</style>
