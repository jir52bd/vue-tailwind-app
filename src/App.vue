<script setup>
import { onMounted } from 'vue';
import DefaultLayout from './layouts/DefaultLayout.vue';
import { useThemeStore } from './stores/theme';
// import IdCard from './components/IdCard.vue';
import IdBuilder from './pages/IdBuilder.vue'
// import Home from './pages/Home.vue';

const themeStore = useThemeStore();

onMounted ( () => {
    themeStore.initTheme();
})

</script>

<template>
  <!-- <DefaultLayout /> -->
  <IdBuilder />
</template>


<style scoped>

</style>
