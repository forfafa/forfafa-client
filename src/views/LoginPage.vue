<template>
  <div class="container">

    <!-- 로그인 area  -->
    <section class="section">
      <h1>포파파</h1>
      <h2>근처 또래 아빠 친구 찾기</h2>
      <h2>함께 하는 소모임 참여</h2>
      <!-- Login content goes here -->

    <input type="text" id="userId" v-model="userId" placeholder="아이디를 입력하세요" /><br/>
    <input type="password" id="password" v-model="password" placeholder="비밀번호를 입력하세요" /><br/>
    <button @click="goLogin">로그인</button><br/>
    </section>
    
<hr/>
    <!-- sns login area  -->
    <section class="section">
      <h2>소셜 로그인</h2>
    
    <!-- button @click="goLoginGoogle">구글로 시작</button><br/ -->
    <button @click="openModal">네이버로 시작</button><br/>
    <ConfirmModal
          :visible="showModal"
          message="포파파에서 네이버를 열려고 합니다."
          @confirm="handleNaConfirm"
          @cancel="handleNaCancel"
        />


    <button @click="goLoginKakao">카카오로 시작</button><br/>

    <button @click="goToRegist">회원가입하기</button><br/>
    <button @click="goToHome">나중에</button>
  </section>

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
        //localStorage.setItem('sessionKey', response.sessionKey);
    }else {
        console.log('로그인 정상실패:', response.data)
    }
  } catch (error) {
    console.error('로그인 실패:', error.response ? error.response.data : error.message)
  }
}

const goLoginKakao = () => {
  // 카카오 로그인 로직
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
button {
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
}
</style>
