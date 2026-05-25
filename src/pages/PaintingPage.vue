<template>
  <div class="painting-page" v-if="painting">
    <div class="painting-detail">
      <div class="painting-image">
        <img :src="painting.url" :alt="painting.title">
      </div>
      <div class="painting-info">
        <h1 class="painting-title">{{ painting.title }}</h1>
        <p class="painting-artist">🎨 {{ painting.artist }}</p>
        <p class="painting-description">{{ painting.description }}</p>
        <button @click="goBack" class="back-button">← Вернуться в галерею</button>
      </div>
    </div>
  </div>
  <div v-else-if="loading" class="loading">Загрузка...</div>
  <div v-else-if="error" class="error">{{ error }}</div>
  <div v-else class="error">Картина не найдена</div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { usePaintingsStore } from '@/stores/paintingsStore'

const route = useRoute()
const router = useRouter()
const paintingsStore = usePaintingsStore()
const { paintings, loading, error } = storeToRefs(paintingsStore)

const painting = computed(() => {
  return paintings.value.find(p => p.id === route.params.id)
})

onMounted(async () => {
  if (!paintings.value.length) {
    await paintingsStore.fetchPaintings()
  }
})

const goBack = () => {
  router.push({ path: '/gallery' })
}
</script>

<style scoped>
.painting-page {
  max-width: 1000px;
  margin: 0 auto;
}
.painting-detail {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}
.painting-image {
  flex: 1.2;
  min-width: 280px;
}
.painting-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.painting-info {
  flex: 1;
  padding: 2rem;
}
.painting-title {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  color: #2c3e50;
}
.painting-artist {
  font-size: 1.2rem;
  color: #7f8c8d;
  margin-bottom: 1.5rem;
  border-left: 4px solid #e67e22;
  padding-left: 1rem;
}
.painting-description {
  line-height: 1.6;
  color: #34495e;
  margin-bottom: 2rem;
}
.back-button {
  background: #2c3e50;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 40px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.2s;
}
.back-button:hover {
  background: #e67e22;
}
.loading, .error {
  text-align: center;
  padding: 2rem;
  font-size: 1.2rem;
}
.error {
  color: #e74c3c;
}
@media (max-width: 700px) {
  .painting-detail {
    flex-direction: column;
  }
  .painting-info {
    padding: 1.5rem;
  }
}
</style>