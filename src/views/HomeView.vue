<template>
  <div class="home">
    <h1>首页</h1>
    
    <!-- 已登录状态 -->
    <div v-if="isLogin">
      <p>已登录</p>
      <button @click="handleLogout" style="color: red;">退出登录</button>
    </div>
    
    <!-- 未登录状态 -->
    <div v-else>
      <p>未登录</p>
      <p>
        请点击导航栏的 
        <span 
          @click="$router.push('/login')" 
          style="color: blue; text-decoration: underline; cursor: pointer;"
        >
          Login
        </span> 
        按钮登录
      </p>
    </div>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex'

export default {
  name: 'HomePage',
  computed: {
    ...mapState(['isLogin'])
  },
  methods: {
    ...mapMutations(['logout']),
    handleLogout() {
      this.logout()
    }
  }
}
</script>

<style scoped>
.home {
  text-align: center;
  padding: 50px;
}
</style>