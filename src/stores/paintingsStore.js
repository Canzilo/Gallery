import { defineStore } from 'pinia'
import axios from 'axios'

export const usePaintingsStore = defineStore('paintings', {
  state: () => ({
    paintings: [],
    loading: false,
    error: null
  }),
  getters: {
    getPaintingById: (state) => (id) => {
      return state.paintings.find(painting => painting.id === id)
    }
  },
  actions: {
    async fetchPaintings() {
      if (this.paintings.length) return // уже загружены
      this.loading = true
      this.error = null
      try {
        const response = await axios.get('http://localhost:3000/paintings')
        this.paintings = response.data
      } catch (err) {
        this.error = err.message || 'Ошибка загрузки данных'
        console.error(err)
      } finally {
        this.loading = false
      }
    }
  }
})