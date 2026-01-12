<template>
    <div class="home-section">
        <h1>Call from Home Component</h1>
        <AboutView />
    </div>
</template>

<script>
import AboutView from './About.vue'
export default {
    name: 'HomeView',
    components: {
        AboutView
    }   
}
</script>

<style scoped>
.home-section {
    background-color: #f07070;
    padding: 40px;
}
</style>