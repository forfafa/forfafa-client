<template>
  <div class="MainPage flexType1">
    <div class="logoBox">
      <img src="@/assets/src/logo_transparent.png" alt="" class="logoImg">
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
            <a href="#" class="msg joinUs" @click="authLocation">회원가입</a>
          </div>
          <button type="button" class="btnType260" @click="loginViaPass">
            <p class="goLogin">로그인</p>
          </button>
        </div>
        <div class=" btnCon login_boxowy">
          <div class="btnBox btnBox1 flexType1 btnType260 brand_google" type="button">
            <div class="brandLogoBox ">
              <img src="@/assets/src/logo_google.png" alt="img" class="brandLogoImg logo_google">
            </div>
            <button type="button" class="guideMsg" @click="loginViaGoogle">구글로 로그인하기</button>
          </div>
          <div class="btnBox btnBox2 flexType1 btnType260 brand_kakao">
            <div class="brandLogoBox ">
              <img src="@/assets/src/logo_kakao.png" alt="img" class="brandLogoImg">
            </div>
            <button type="button" class="guideMsg" @click="loginViaKakao">카카오로 로그인하기</button>
          </div>
          <div class="btnBox btnBox3 flexType1 btnType260 brand_naver">
            <div class="brandLogoBox ">
              <img src="@/assets/src/logo_naver_transparent.png" alt="img" class="brandLogoImg">
            </div>
            <button type="button" class="guideMsg" @click="loginViaNaver">네이버로 로그인하기</button>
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


<script>
export default {
  data() {
    return {
      username: '',
      password: '',
      error: '',
    }
  },
  methods: {

    loginViaNaver() {
      const clientId = 'y6gZ9OFeRQgxoe23U4fn';
      const redirectUri = encodeURIComponent('http://192.168.0.18:8081/localList');
      const state = Math.random().toString(36).substring(2, 15);
      sessionStorage.setItem('oauth_state', state);
      const naverAuthUrl = `https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}&state=${state}`;

      window.location.href = naverAuthUrl;
    },
    loginViaKakao() {
      const clientId = 'JEftvEiQvBdnlEcfxYvAsUfTDg95sxyj';
      const redirectUri = encodeURIComponent('http://192.168.0.18:8081/localList');
      const state = Math.random().toString(36).substring(2, 15);
      sessionStorage.setItem('oauth_state', state);
      const kakaoAuthUrl = `https://kauth.kakao.com/oauth/authorize?response_type=code&client_id=${clientId}&redirect_uri=${redirectUri}&state=${state}`;

      window.location.href = kakaoAuthUrl;
    },
    loginViaGoogle() {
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
    },
    loginViaPass() {
      const clientId = 'a3ca3094-bfdf-4697-b27f-b39ecaa208f3'; // SKT PASS 개발자센터에서 발급받은 클라이언트ID
      const redirectUri = encodeURIComponent('http://localhost:8080/localList'); // 인증 완료 후 리다이렉트 URI
      const state = Math.random().toString(36).substring(2, 15); // CSRF 방지용 임의 문자열
      sessionStorage.setItem('pass_oauth_state', state); // 상태 저장

      const passAuthUrl =
          `https://pass.sktelecom.com/oauth/authorize?` +
          `response_type=code&` +
          `client_id=${clientId}&` +
          `redirect_uri=${redirectUri}&` +
          `state=${state}`;

      // SKT PASS 인증 페이지로 이동
      window.location.href = passAuthUrl;
    },
    authLocation() {
      if (confirm('위치 정보 사용 동의가 필요합니다. 동의하시겠습니까?')) {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
              (position) => {
                console.log('위치:', position.coords.latitude, position.coords.longitude);
                // 위치 정보 가져온 후 LocaListView로 이동
                this.$router.push({name: 'LocaList'});
              },
              (error) => {
                console.error(error);  // 오류 출력 추가
                alert('위치 정보를 가져오지 못했습니다.');
                this.$router.push({name: 'LocaList'});
              }
          );
        } else {
          alert('위치 정보 로드에 실패했습니다.');
          this.$router.push({name: 'LocaList'});
        }
      } else {
        alert('위치 정보 동의가 필요합니다.');
      }
    },
    goLocaList() {
      this.$router.push({name: 'LocaList'});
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
  //background-color: #03E965;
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
