<template>
  <div class="MainPage flexType1">
    <div class="logoBox">
      <img src="@/assets/src/forfafa_transparent.png" alt="" class="logoImg">
    </div>
    <form @submit.prevent="handleLogin">
      <div class="btnBox">
        <div class="btnCon btnBox1 flexType1 btnType260" type="button">
          <div class="brandLogoBox">
            <img src="@/assets/src/logo_google.png" alt="img" class="brandLogoImg"> 
          </div>
          <p class="guideMsg">구글로 로그인하기</p>
        </div>
        <div class="btnCon btnBox2 flexType1 btnType260">  
          <div class="brandLogoBox">
            <img src="@/assets/src/logo_kakao.png" alt="img" class="brandLogoImg"> 
          </div> 
          <p class="guideMsg">카카오로 로그인하기</p>
        </div>
        <div class="btnCon btnBox3 flexType1 btnType260"> 
          <div class="brandLogoBox">
            <img src="@/assets/src/logo_naver.png" alt="img" class="brandLogoImg"> 
          </div> 
          <p class="guideMsg">네이버로 로그인하기</p>
        </div>
      </div> 
      <!-- <div class="btnBox flexCol">
       
        <button type="button" class="btnType260">hello</button>
        <button type="button" class="btnType260">hello</button>
        <button type="button" class="btnType260">hello</button>
        <button type="button" class="btnType260">hello</button>
      </div> -->
<!--      <input class="inputType160" v-model="username" type="text" placeholder="Username2dd2" required />-->
<!--      <input class="inputType160" v-model="password" type="password" placeholder="Password" required />-->
<!--      <button type="submit">Login</button>-->
<!--      <p v-if="error" class="error">{{ error }}</p>-->
    </form>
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
  background-image:var(--main-gradient);
  position:relative;
}

.MainPage .logoBox {
  position:absolute;
  top:20vh;
  left:50%;
  transform:translateX(-50%); 
  width:120px;
  height:120px;
  min-width:120px;
  min-height:120px;
  padding:2px;
  overflow:hidden;
}

.MainPage .logoBox .logoImg{
  width:100%;
  height:100%;
  object-fit:contain;

}


.btnBox .brandLogoBox  { 
  width: 36px;
  height: 36px;
  padding: 2px;
  overflow: hidden;
  margin-right: 20px;

}

.btnBox .brandLogoBox .brandLogoImg{  
  width: 100%;
  height: 100%;
  object-fit: cover; 
}

.MainPage .btnBox .btnType260 {
  margin-bottom: 10px;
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
