<template>
  <main class="main-content">
    <div class="container">
      <slot />
    </div>
  </main>
</template>

<script setup>
</script>

<style scoped>
.main-content {
  flex: 1;
  padding: 2rem 0;
  min-height: calc(100vh - 140px);
}
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}
</style>