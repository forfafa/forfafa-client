<template>
  <div class="loca_wrapwui">
    <div class="areaWrap">
      <form @submit.prevent="handleLogin">
        <div class="loca_boxfxp flexType2 inputType80vw" >
          <i class="fa-solid fa-angle-left"></i>
          <input type="search" placeholder="Search by neighborhood" class="">

        </div>
        <div class="loca_boxe4z inputType80vw flexType1" type="button">
          <i class="fa-solid fa-location-crosshairs"></i>
          <button type="button" class="">
            근처 동네로 찾기
          </button>
        </div>
        <div class="loca_boxli6 flexCol">
          <p class="msg">근처 동네</p>
          <a href="#" class="locaList">경기도 고양시 일산동구 백석동</a>
          <a href="#" class="locaList">경기도 고양시 일산동구 백석동</a>
          <a href="#" class="locaList">경기도 고양시 일산동구 백석동</a>
          <a href="#" class="locaList">경기도 고양시 일산동구 백석동</a>
          <a href="#" class="locaList">경기도 고양시 일산동구 백석동</a>

          <a href="#" class="locaList">경기도 고양시 일산동구 백석동</a>
          <a href="#" class="locaList">경기도 고양시 일산동구 백석동</a>
          <a href="#" class="locaList">경기도 고양시 일산동구 백석동</a>
          <a href="#" class="locaList">경기도 고양시 일산동구 백석동</a>
          <a href="#" class="locaList">경기도 고양시 일산동구 백석동</a>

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
  min-width:90vw;
  padding: 10px 10px 0 10px;
}

.loca_boxfxp {
  min-width:90vw;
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
  background-image: var(--gradient1);
  border:none;
  border-radius: 10px;
  min-width:90vw;

}

.loca_boxe4z i {
  color:#fff;
  padding: 0 20px;
}

.loca_boxe4z button {
  border:none;
  background-color: transparent;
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

}



</style>
