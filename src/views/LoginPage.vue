<template>
  <div class="MainPage flexType1">
    <div class="logoBox">
      <img src="@/assets/img/logo_transparent.png" alt="" class="logoImg">
    </div>
    <div class="areaWrap">
      <form @submit.prevent="handleLogin">
        <div class="idBox">
          <label for="idInput" class="idInputLabel flexType2 " >
            <i class="fa-regular fa-user left"></i>
            <input type="text" name="idInput" id="" placeholder="전화번호 입력" class="idInput">
            <i class="fa-solid fa-xmark xmark"></i>
          </label>
          <label for="pwInput" class="pwInputLabel flexType2" >
            <i class="fa-solid fa-lock left"></i>
            <input type="password" name="pwInput" id=""
                   v-model="password"
                   placeholder="비밀번호" class="pwInput">

            <i class="fa-regular fa-eye-slash closedEye"></i>
            <!--            <i class="fa-solid fa-eye openedEye"></i>-->
            <i class="fa-solid fa-xmark xmark"></i>
          </label>
        </div>
        <div class="forgotPw">
          <div class="flexType3">
            <a href="#" class="msg" >비밀번호를 잊으셨나요?</a>
            <a href="#" class="msg joinUs" @click="goToRegist">회원가입</a>
          </div>
          <button type="button" class="btnType260" @click="goLogin">
            <p class="goLogin">로그인</p>
          </button>
        </div>
        <div class=" btnCon login_boxowy">
          <div class="btnBox btnBox1 flexType1 btnType260 brand_google" type="button">
            <div class="brandLogoBox ">
              <img src="@/assets/img/logo_google.png" alt="img" class="brandLogoImg logo_google">
            </div>
            <button type="button" class="guideMsg" @click="goLoginGoogle">구글로 로그인하기</button>
          </div>
          <div class="btnBox btnBox2 flexType1 btnType260 brand_kakao">
            <div class="brandLogoBox ">
              <img src="@/assets/img/logo_kakao.png" alt="img" class="brandLogoImg">
            </div>
            <button type="button" class="guideMsg" @click="goLoginKakao">카카오로 로그인하기</button>
          </div>
          <div class="btnBox btnBox3 flexType1 btnType260 brand_naver">
            <div class="brandLogoBox ">
              <img src="@/assets/img/logo_naver_transparent.png" alt="img" class="brandLogoImg">
            </div>
            <button type="button" class="guideMsg" @click="openModal">네이버로 로그인하기</button>
            <ConfirmModal
          :visible="showModal"
          message="포파파에서 네이버를 열려고 합니다."
          @confirm="handleNaConfirm"
          @cancel="handleNaCancel"
        />
          </div>
           <div class="btnBox btnBox2 flexType1 btnType260 brand_kakao">
            <div class="brandLogoBox ">
              <img src="@/assets/img/logo_kakao.png" alt="img" class="brandLogoImg">
            </div>
            <button type="button" class="guideMsg" @click="goToHome">나중에 ??</button>
          </div>
        </div>
        <div class="copyrights">
          <p class="msg msg1">계속 진행하시면 포파파의
            <a href="#" class="msg terms">서비스 이용약관</a> 및<br>
            <a href="#" class="msg terms">개인정보 보호정책</a>에 <br>동의하는 것으로 반영됩니다.
          </p>

          <p class="msg msg2"></p>
          <p class="msg copyMsg">Copyright Ⓒforfafa. All rights reserved.</p>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'
import ConfirmModal from '@/components/ConfirmModal.vue'

const router = useRouter()

const userId = ref('')
const password = ref('')
const showModal = ref(false)

const openModal = () => {
  showModal.value = true
}


const goToHome = () => {
  router.push('/home')
}

const goToRegist = () => {
  router.push('/regist')
}

const goLogin = async () => {
  
  try {
    const base = process.env.API_BASE_URL || 'http://localhost:8080'
    const response = await axios.post(base + '/api/User/signin', {
      userId: userId.value,
      auserId: userId.value,
      password: password.value
    })

    if (response.success) {
        console.log('로그인 성공:', response.data)
        // const { sessionKey } = event.data
        localStorage.setItem('SESSION_KEY', response.sessionKey);
        // 로그인 성공 시 다른 페이지로 이동
        this.$router.push('/home')
    }else {
        console.log('로그인 정상실패:', response.data)
    }
  } catch (error) {
    console.error('로그인 실패:', error.response ? error.response.data : error.message)
  }
}


const goLoginGoogle = () => {
  // 구글  로그인 로직 테스트 해야함  !! 
  const clientId = '754312536906-lopk7p8667qp0685m2vnqao43h1343nv.apps.googleusercontent.com';
      const redirectUri = encodeURIComponent('http://localhost:8080/localList');
      const scope = encodeURIComponent('openid profile email');
      const state = Math.random().toString(36).substring(2, 15);
      sessionStorage.setItem('oauth_state', state);

      const googleAuthUrl =
          `https://accounts.google.com/o/oauth2/v2/auth?` +
          `response_type=code&` +
          `client_id=${clientId}&` +
          `redirect_uri=${redirectUri}&` +
          `scope=${scope}&` +
          `state=${state}&` +
          `access_type=offline&` +
          `prompt=consent`;

      window.location.href = googleAuthUrl;
}


const goLoginKakao = () => {
  // 카카오 로그인 로직 확인 안함!! 
  const clientId = 'JEftvEiQvBdnlEcfxYvAsUfTDg95sxyj';
  const redirectUri = encodeURIComponent('http://192.168.0.18:8081/localList');
  const state = Math.random().toString(36).substring(2, 15);
  sessionStorage.setItem('oauth_state', state);
  const kakaoAuthUrl = `https://kauth.kakao.com/oauth/authorize?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}&state=${state}`;

  window.location.href = kakaoAuthUrl;
}


const handleNaConfirm = () => {
  showModal.value = false
  //alert('연결!')
  //location.href ='https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=UPiQY6NUTmqeusU8HLX_&redirect_uri=http://localhost:8080/naver/callback&state=GENERATED_STATE'

  window.open(
          'https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=UPiQY6NUTmqeusU8HLX_&redirect_uri=http://localhost:8080/naver/callback&state=GENERATED_STATE', // 백엔드 OAuth 시작 URL
          'OAuth Login',
          'width=600,height=700'
  );

  // 메시지 수신 대기
  window.addEventListener('message', handleOAuthMessage);
}

const handleOAuthMessage = (event) => {
  // 보안: 신뢰할 수 있는 origin만 허용
  if (event.origin !== 'http://localhost:8080') return;

  console.log('handleOAuthMessage:', event)
  const { success  } = event.data;

  if (success == true) {
    const { sessionKey } = event.data
    console.log('OAuth 인증 성공! 세션 키:', sessionKey)

    localStorage.setItem('SESSION_KEY', sessionKey)
    router.push('/home')
  }else {
    router.push('/agree')
  }



}



const handleNaCancel = () => {
  showModal.value = false;
}
</script>



<style scoped>

.MainPage {
  width: 100vw;
  min-height: 120vh;
  height: 120vh;
  background-image: var(--gradient1);
  position: relative;
}

.MainPage .logoBox {
  border:none;
  position:absolute;
  top:16vh;
  left:50%;
  transform:translateX(-50%);
  width:100px;
  height:100px;
  padding:2px;
  overflow:hidden;
}

.MainPage .logoBox .logoImg{
  width:100%;
  height:100%;
  object-fit:contain;

}

.areaWrap {
  position: absolute;
  top: 40vh;
}


.forgotPw .msg {
  font-size: 14px;
  color: #fff;
  margin-left: 10px;
  text-decoration: underline;
}


.forgotPw .btnType260 {
  margin: 20px 0;

}

.forgotPw .btnType260 .goLogin {
  background-image: linear-gradient(
      to bottom right,
      #FF6B00 10%,
      #EE3320 70%
  );
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: bold;
  font-size: 18px;
}

.btnCon .btnBox {
  margin-bottom: 10px;
  position: relative;
}


.btnCon .brand_google {
  border: 1px solid #ccc;
}

.btnCon .brand_kakao {
  background-color: #FAE100;
}

.btnCon .brand_naver {
  /* background-color: #03E965; */
  background-image: var(--gradient2);

}

.login_boxowy button {
  border:none;
  background-color: transparent;
}


.btnBox .brandLogoBox {
  width: 44px;
  height: 44px;
  min-width: 44px;
  min-height: 44px;
  overflow: hidden;
  margin-right: 20px;
  position: absolute;
  left: 20px;
}

.btnBox .brandLogoBox .brandLogoImg {
  width: 28px;
  height: 28px;
  object-fit: cover;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}


.brand_kakao img,
.brand_naver img {
  min-width: 44px;
  min-height: 44px;
  object-fit: cover;

}


.MainPage .btnBox .btnType260 {
  margin-bottom: 10px;
}

.idBox {
  border: 1px solid #ccc;
  border-radius: 10px;
  background-color: #fff;
  overflow: hidden;
  margin-bottom: 20px;
}

.idBox .idInputLabel,
.idBox .pwInputLabel {
  border-bottom: 1px solid #ccc;
  /* border:1px solid red; */
  /* width: 70vw; */
  height: 60px;
  overflow: hidden;
  position: relative;
}

.idInputLabel .left,
.pwInputLabel .left {
  margin-top: -2px;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 20px;
  color: #6c6c6c;
}

.idInputLabel .xmark,
.pwInputLabel .xmark {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  right: 20px;
  color: #6c6c6c;
  font-size: 18px;

}

.pwInputLabel .closedEye,
.pwInputLabel .openedEye {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  right: 46px;
  color: #6c6c6c;
  font-size: 18px;


}

.idBox .idInputLabel .idInput,
.idBox .pwInputLabel .pwInput {
  margin-top: 2px;
  height: 50px;
  line-height: 50px;
  border: none;
  background-color: transparent;
  padding-left: 50px;

}

.showPw {
  text-decoration: underline;
  width: 120px;
  font-size: 14px;
  color: #ccc;
}

.copyrights {
  margin: 0 auto;
  text-align: center;
}


.copyrights .msg {
  color: #fff;
  font-size: 12px;
}

.copyrights .msg1 {
  margin-top: 40px;
}

.copyrights .terms {
  font-weight: 500;
  text-decoration: underline;
}

.copyrights .copyMsg {
  padding: 20px 0;

}


.error {
  color: red;
}

.login-page {
  max-width: 320px;
  margin: auto;
  padding: 1em;
}

input {
  display: block;
  width: 100%;
  margin-bottom: 0.5em;
}

button {
  width: 100%;
  padding: 0.5em;
}

.inputType160 {
  border: 1px solid #ccc;
  width: 160px;
  height: 32px;

}
</style>
