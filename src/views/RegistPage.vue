<template>
  <div>
    <h1>회원가입  Page</h1>
    <!-- Login content goes here -->

    <button @click="goToRegist">등록</button>
    <button @click="goCancel">취소</button>


  </div>
</template>

<script>

export default {
  name: 'RegistPage',
  methods: {
     goToRegist() {

       //this.$router.push('/home');
     },
     goCancel() {
            this.$router.push('/home');
          },
   },

};
</script>


<style scoped>
button {
  padding: 10px 20px;
  font-size: 16px;
  cursor: pointer;
}
</style>
