<template>
  <div id="app">
    <div class="nav-container">
      <div class="nav">
        <button @click="$router.push('/')">Home</button>
        <button @click="$router.push('/')">About</button>
        <button @click="$router.push('/login')">Login</button>
      </div>
    </div>
    <router-view/>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 20px;
}

.nav-container {
  display: flex;
  justify-content: center;
  margin-bottom: 30px;
}

.nav {
  display: inline-flex;
  background: #f5f5f5;
  padding: 10px 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.nav button {
  margin: 0 10px;
  padding: 8px 20px;
  cursor: pointer;
  border: none;
  background: white;
  border-radius: 4px;
  font-size: 14px;
  transition: all 0.3s;
}

.nav button:hover {
  background: #e8e8e8;
  transform: translateY(-1px);
}
</style>