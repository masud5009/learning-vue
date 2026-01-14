<template>
  <section class="page-section">
    <h1>{{ title }}</h1>
    <p class="lead">
      Welcome to the Home page. This area highlights core Vue topics and lets
      you test parent-child communication.
    </p>
    <div class="feature-grid">
      <div class="feature-card">
        <h3>Components</h3>
        <p>Break the UI into reusable blocks and keep the code clean.</p>
      </div>
      <div class="feature-card">
        <h3>Reactivity</h3>
        <p>Update the view instantly when the state changes.</p>
      </div>
      <div class="feature-card">
        <h3>Events</h3>
        <p>Emit events to communicate from child to parent.</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HomePage',
  data() {
    return {
      title: "Props and Emits"
    }
  }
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

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}

.feature-card {
  padding: 16px;
  border: 1px solid #e3e7ef;
  border-radius: 10px;
  background: #ffffff;
}

.feature-card h3 {
  margin: 0 0 8px;
}
</style>
