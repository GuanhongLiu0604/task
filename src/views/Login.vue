<template>
  <div class="login">
    <h2>登录页面</h2>
    <button @click="handleLogin">点击登录</button>
  </div>
</template>

<script>
export default {
  name: 'LoginPage',
  methods: {
    handleLogin() {
      this.$store.commit('login')
      this.$router.push('/')
    }
  }
}
</script>

<style scoped>
.login {
  text-align: center;
  padding: 50px;
}

.login button {
  margin-top: 20px;
  padding: 10px 30px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
</style>