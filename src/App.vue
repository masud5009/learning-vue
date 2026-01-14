<template>
  <nav class="navbar">
    <div class="navbar-brand">Learn Vue</div>
    <div class="navbar-links">
      <router-link class="navbar-link" to="/">Home</router-link>
      <router-link class="navbar-link" to="/docs">Docs</router-link>
      <router-link class="navbar-link" to="/about">About</router-link>
    </div>
  </nav>
  <main class="page">
    <router-view />
  </main>
</template>

<script>
export default {
  name: 'App',
  components: {}
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  margin-top: 0;
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  background: #f5f7fb;
  border-bottom: 1px solid #e3e7ef;
}

.navbar-brand {
  font-weight: 700;
  letter-spacing: 0.5px;
}

.navbar-links {
  display: flex;
  gap: 16px;
}

.navbar-link {
  background: transparent;
  border: none;
  padding: 6px 8px;
  color: #2c3e50;
  text-decoration: none;
  font-weight: 600;
  cursor: pointer;
}

.navbar-link:hover {
  color: #1f6feb;
}

.navbar-link.router-link-exact-active {
  color: #1f6feb;
  border-bottom: 2px solid #1f6feb;
}

.page {
  max-width: 900px;
  margin: 0 auto;
  padding: 28px 24px 40px;
  text-align: left;
}
</style>
