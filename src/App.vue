<template>
  <div class="app">
    <Header />
    <Main>
      <router-view />
    </Main>
    <Footer />
  </div>
</template>

<script setup>
import Header from '@/components/Header.vue'
import Main from '@/components/Main.vue'
import Footer from '@/components/Footer.vue'
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f5f7fa;
}
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
</style>