<template>
  <header class="app-header">
    <div class="container">
      <h1 class="logo">🎨 Галерея искусства</h1>
      <nav>
        <router-link to="/gallery" class="nav-link">Галерея</router-link>
      </nav>
    </div>
  </header>
</template>

<script setup>
</script>

<style scoped>
.app-header {
  background: linear-gradient(135deg, #2c3e50, #1a2632);
  color: white;
  padding: 1rem 0;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.logo {
  font-size: 1.5rem;
  margin: 0;
}
.nav-link {
  color: white;
  text-decoration: none;
  font-weight: bold;
  transition: opacity 0.2s;
}
.nav-link:hover {
  opacity: 0.8;
}
</style>