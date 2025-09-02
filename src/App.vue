<template>
	<Navbar v-if="!$route.meta.hideNavbar" />
	<router-view />
	<ConfirmDialog />
	<Toast />
</template>

<script setup lang="ts">
import Navbar from './components/Nabar.vue';

</script>

<style scoped>

</style>