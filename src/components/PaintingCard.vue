<template>
  <router-link :to="`/painting/${painting.id}`" class="card-link">
    <div class="painting-card">
      <div class="card-image">
        <img :src="painting.url" :alt="painting.title" loading="lazy">
      </div>
      <div class="card-info">
        <h3 class="card-title">{{ painting.title }}</h3>
        <p class="card-artist">{{ painting.artist }}</p>
      </div>
    </div>
  </router-link>
</template>

<script setup>
defineProps({
  painting: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.card-link {
  text-decoration: none;
  color: inherit;
  display: block;
}
.painting-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  height: 100%;
  cursor: pointer;
}
.painting-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);
}
.card-image {
  width: 100%;
  height: 250px;
  overflow: hidden;
}
.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}
.painting-card:hover .card-image img {
  transform: scale(1.05);
}
.card-info {
  padding: 1rem;
  text-align: center;
}
.card-title {
  margin: 0 0 0.5rem;
  font-size: 1.1rem;
  color: #2c3e50;
}
.card-artist {
  margin: 0;
  color: #7f8c8d;
  font-size: 0.9rem;
}
</style>