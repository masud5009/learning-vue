<template>
  <nav class="navbar">
    <div class="navbar-brand">Learn Vue</div>
    <div class="navbar-links">
      <button class="navbar-link" :class="{ active: currentPage === 'home' }" @click="setPage('home')" type="button">
        Home
      </button>
      <button class="navbar-link" :class="{ active: currentPage === 'docs' }" @click="setPage('docs')" type="button">
        Docs
      </button>
      <button class="navbar-link" :class="{ active: currentPage === 'about' }" @click="setPage('about')" type="button">
        About
      </button>
    </div>
  </nav>
  <main class="page">
    <HomePage v-if="currentPage === 'home'" />
    <DocsPage v-else-if="currentPage === 'docs'" />
    <AboutPage v-else />
  </main>
</template>

<script>
import HomePage from './components/HomePage.vue'
import DocsPage from './components/DocsPage.vue'
import AboutPage from './components/AboutPage.vue'

export default {
  name: 'App',
  components: {
    HomePage,
    DocsPage,
    AboutPage
  },
  data() {
    return {
      currentPage: "home",
    }
  },
  methods: {
    setPage(page) {
      this.currentPage = page
    },
    changeValueFromParent(value) {
      this.title = value
    }
  }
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

.navbar-link.active {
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
