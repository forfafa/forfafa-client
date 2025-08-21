<template>
  <form @submit.prevent="handleLogin">
    <input v-model="username" type="text" placeholder="Username" required />
    <input v-model="password" type="password" placeholder="Password" required />
    <button type="submit">Login</button>
    <p v-if="error" class="error">{{ error }}</p>
  </form>
</template>

<script>
export default {
  data() {
    return {
      username: '',
      password: '',
      error: ''
    }
  },
  methods: {
    async handleLogin() {
      this.error = ''
      try {
        const response = await fetch('http://localhost:8080/api/login', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({username: this.username, password: this.password})
        })

        if (!response.ok) {
          throw new Error('Invalid credentials')
        }

        const data = await response.json()
        localStorage.setItem('token', data.token)

        // 로그인 성공 시 동네선택 리스트 페이지로 이동
        this.$router.push('/neighborhoods')
      } catch (e) {
        this.error = e.message
      }
    }
  }
}
</script>

<style scoped>
.error {
  color: red;
}
</style>