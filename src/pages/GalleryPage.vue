<template>
  <div class="gallery-page">
    <h2 class="page-title">Галерея картин</h2>
    <div v-if="loading" class="loading">Загрузка...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else class="gallery-grid">
      <PaintingCard
        v-for="painting in paintings"
        :key="painting.id"
        :painting="painting"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { usePaintingsStore } from '@/stores/paintingsStore'
import PaintingCard from '@/components/PaintingCard.vue'

const paintingsStore = usePaintingsStore()
const { paintings, loading, error } = storeToRefs(paintingsStore)

onMounted(() => {
  paintingsStore.fetchPaintings()
})
</script>

<style scoped>
.gallery-page {
  text-align: center;
}
.page-title {
  margin-bottom: 2rem;
  color: #2c3e50;
  font-size: 2rem;
}
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
@media (max-width: 800px) {
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 500px) {
  .gallery-grid {
    grid-template-columns: 1fr;
  }
}
.loading, .error {
  font-size: 1.2rem;
  padding: 2rem;
  color: #7f8c8d;
}
.error {
  color: #e74c3c;
}
</style>