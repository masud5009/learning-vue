<template>
    <div class="about-section">
        <h1>Call from About Component</h1>
        <ProductView />
    </div>
</template>

<script>
import ProductView from './Products.vue';
export default {
    name: 'AboutView',
    components: {
        ProductView
    }
}
</script>

<style scoped>
.about-section {
    background-color: #ffffff;
    padding: 20px;
}
</style>