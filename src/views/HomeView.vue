<template>
    <HeroSection />
    <FeaturedCategories />
    <FeaturedProducts :showOnProductOnly="true" />
    <Footer />
</template>

<script setup lang="ts">
import HeroSection from '../components/HeroSection.vue';
import FeaturedCategories from '../components/FeaturedCategories.vue';
import FeaturedProducts from '../components/FeaturedProducts.vue';
import Footer from '../components/Footer.vue';
</script>

<style scoped>
/* Add any specific styles for the Home page here */
</style>
