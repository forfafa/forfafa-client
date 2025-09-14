<template>
  <div class="MainPage flexType1">
    <div class="areaWrap">
      <form @submit.prevent="handleLogin">

        <HeaderComponent />
        <div class="logoBox">
        </div>

        <NavComponent />
      </form>
    </div>
  </div>
</template>


<script>
import HeaderComponent from '@/components/HeaderComponent.vue'
import NavComponent from '@/components/NavComponent.vue'

export default {
  components: { HeaderComponent,NavComponent },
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
  height: auto;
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
