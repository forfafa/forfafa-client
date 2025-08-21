<template>
  <div class="MainPage flexType1">
    <div class="logoBox">
      <img src="@/assets/src/logo_ver2.png" alt="" class="logoImg">
    </div>
    <div class="areaWrap">
      <form @submit.prevent="handleLogin">
        <div class="idBox">
          <label for="idInput" class="idInputLabel flexType2 " >
            <i class="fa-regular fa-user"></i>
            <input type="search" name="idInput" id="" placeholder="전화번호 입력" class="idInput">
          </label>
          <label for="pwInput" class="pwInputLabel flexType2" >
            <i class="fa-solid fa-lock"></i>
            <input type="search" name="pwInput" id="" placeholder="비밀번호" class="pwInput">
            <p class="showPw">비밀번호 표시</p>
          </label>
        </div>
        <div class="forgotPw">
          <div class="flexType3">
            <p class="msg">비밀번호를 잊으셨나요?</p>
            <a href="#" class="msg joinUs" @click="authLocation">회원가입</a>
          </div>
          <button type="button" class="btnType260">
            <p class="goLogin">로그인</p>
          </button>
        </div>
        <div class=" btnCon">
          <div class="btnBox btnBox1 flexType1 btnType260 brand_google" type="button">
            <div class="brandLogoBox ">
              <img src="@/assets/src/logo_google.png" alt="img" class="brandLogoImg logo_google">
            </div>
            <p class="guideMsg">구글로 로그인하기</p>
          </div>
          <div class="btnBox btnBox2 flexType1 btnType260 brand_kakao">
            <div class="brandLogoBox ">
              <img src="@/assets/src/logo_kakao.png" alt="img" class="brandLogoImg">
            </div>
            <p class="guideMsg">카카오로 로그인하기</p>
          </div>
          <div class="btnBox btnBox3 flexType1 btnType260 brand_naver">
            <div class="brandLogoBox ">
              <img src="@/assets/src/logo_naver_transparent.png" alt="img" class="brandLogoImg">
            </div>
            <p class="guideMsg">네이버로 로그인하기</p>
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
    authLocation() {
      if (confirm('위치 정보 사용 동의가 필요합니다. 동의하시겠습니까?')) {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
              (position) => {
                console.log('위치:', position.coords.latitude, position.coords.longitude);
                // 위치 정보 가져온 후 LocaListView로 이동
                this.$router.push({ name: 'LocaList' });
              },
              (error) => {
                console.error(error);  // 오류 출력 추가
                alert('위치 정보를 가져오지 못했습니다.');
                this.$router.push({ name: 'LocaList' });
              }
          );
        } else {
          alert('위치 정보 로드에 실패했습니다.');
          this.$router.push({ name: 'LocaList' });
        }
      } else {
        alert('위치 정보 동의가 필요합니다.');
      }
    },
    goLocaList() {
      this.$router.push({ name: 'LocaList' });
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
  width:100vw;
  height:100vh;
  background-image:var(--gradient1);
  position:relative;
}

.MainPage .logoBox {
  position:absolute;
  top:20vh;
  left:50%;
  transform:translateX(-50%); 
  width:240px;
  height:240px;
  min-width:240px;
  min-height:240px;
  padding:2px;
  overflow:hidden;
}

.MainPage .logoBox .logoImg{
  width:100%;
  height:100%;
  object-fit:contain;

}

.areaWrap {
  position: fixed;
  top:40vh;
  //border:1px solid green;
}

.forgotPw .flexType3{
  padding: 0 20px;
}

.forgotPw .msg{
  font-size: 14px;
  color:#fff;
  margin-left: 10px;
  text-decoration: underline;
}


.forgotPw .btnType260 {
  margin:20px 0;

}

.forgotPw .btnType260 .goLogin{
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
  border:1px solid #ccc;
}


.btnCon .brand_kakao {
  background-color: #FAE100;
}

.btnCon .brand_naver {
  //background-color: #03E965;
  background-image: var(--gradient2);

}



.btnBox .brandLogoBox  {
  width: 44px;
  height:44px;
  min-width: 44px;
  min-height: 44px;
  overflow: hidden;
  margin-right: 20px;
  position: absolute;
  left:20px;
}

.btnBox .brandLogoBox .brandLogoImg{
  width: 28px;
  height:28px;
  object-fit: cover;
  position: absolute;
  left:50%;
  top:50%;
  transform: translate(-50%,-50%);
}



.brand_kakao img,
.brand_naver img {
  min-width: 44px ;
  min-height: 44px;
  object-fit: cover;

}


.MainPage .btnBox .btnType260 {
  margin-bottom: 10px;
}

.idBox {
  border:1px solid #ccc;
  border-radius: 10px;
  background-color: #fff;
  overflow: hidden;
  margin-top: 60px;
  margin-bottom: 20px;
}

.idBox .idInputLabel,
.idBox .pwInputLabel {
  border-bottom:1px solid #ccc;
  /* border:1px solid red; */
  /* width: 70vw; */
  height: 60px; 
  overflow: hidden;
  position: relative;
}
 
 .idInputLabel i ,
 .pwInputLabel i {
  margin-top: -2px;
  position: absolute;
  top:50%;
  transform: translateY(-50%);
  left:10px;
  color: #ccc;
}

.idBox .idInputLabel .idInput,
.idBox .pwInputLabel .pwInput{
  height: 60px; 
  line-height: 60px;
  border:none;

  padding-left: 40px;
  
}
 
.showPw {
  text-decoration: underline;
  width: 120px;
  font-size: 14px;
}

.copyrights {
  margin: 0 auto;
  text-align: center;
}


.copyrights .msg {
  color:#fff;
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
