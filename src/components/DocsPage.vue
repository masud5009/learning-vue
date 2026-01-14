<template>
  <section class="page-section">
    <h1>Docs</h1>
    <p class="lead">
      Quick notes to guide your Vue learning. Use this section as a starter
      outline and expand it later with real docs.
    </p>
    <ul class="doc-list">
      <li><strong>Getting started:</strong> project structure and setup.</li>
      <li><strong>Templates:</strong> HTML-like syntax with data binding.</li>
      <li><strong>State:</strong> data, computed, and watchers.</li>
      <li><strong>Events:</strong> props down, events up.</li>
    </ul>
    <div class="callout">
      Tip: Keep components small and focused, then compose them.
    </div>
  </section>
</template>

<script>
export default {
  name: 'DocsPage'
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

.doc-list {
  margin: 0;
  padding-left: 18px;
}

.callout {
  padding: 12px 14px;
  border-left: 4px solid #1f6feb;
  background: #f0f6ff;
  color: #1f3b5c;
}
</style>
