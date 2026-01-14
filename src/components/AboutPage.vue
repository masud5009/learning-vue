<template>
  <section class="page-section">
    <h1>About</h1>
    <p class="lead">
      This project is a small Vue sandbox to practice component structure and
      page layout without a router.
    </p>
    <div class="about-grid">
      <div class="about-card">
        <h3>Purpose</h3>
        <p>Learn basics like props, emits, and state-driven UI.</p>
      </div>
      <div class="about-card">
        <h3>Focus</h3>
        <p>Build clean UI sections and switch them with local state.</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutPage'
}
</script>

<style scoped>
.page-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.lead {
  margin: 0;
  color: #4d5b6a;
}

.about-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}

.about-card {
  padding: 16px;
  border: 1px solid #e3e7ef;
  border-radius: 10px;
  background: #ffffff;
}

.about-card h3 {
  margin: 0 0 8px;
}
</style>
