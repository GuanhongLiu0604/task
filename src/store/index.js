import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    isLogin: false
  },
  mutations: {
    login(state) {
      console.log('执行登录 mutation')
      state.isLogin = true
      console.log('登录状态:', state.isLogin)
    },
    logout(state) {
      console.log('执行退出 mutation')
      state.isLogin = false
      console.log('登录状态:', state.isLogin)
    }
  },
  getters: {
    getLoginStatus: state => state.isLogin
  }
})