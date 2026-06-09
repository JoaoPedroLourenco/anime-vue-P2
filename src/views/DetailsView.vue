<script>
import { useRoute } from 'vue-router'
import axios from 'axios'

export default {
  name: 'DetailsView',
  data() {
    return {
      anime: null,
      loading: true,
    }
  },
  mounted() {
    let route = useRoute()
    this.buscarDetalhesAnime(route.params.id)
  },
  methods: {
    async buscarDetalhesAnime(id) {
      this.loading = true

      const api = axios.create({
        baseURL: 'https://api.jikan.moe/v4/anime',
      })

      try {
        let resposta = await api.get(`/${id}`)
        this.anime = resposta.data.data
      } catch (erro) {
        console.log(erro)
      } finally {
        this.loading = false
      }
    },
  },
}
</script>

<template>
  <main class="w-full h-full flex items-center justify-center bg-[#1d1d1d]">
    <div
      v-if="loading"
      class="w-full min-h-dvh flex flex-col items-center justify-center py-20 gap-4"
    >
      <div
        class="h-12 w-12 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-spin"
      ></div>
      <p class="text-gray-400 font-medium text-sm animate-pulse">Carregando...</p>
    </div>

    <div
      v-else-if="anime"
      class="min-h-screen bg-[#1d1d1d] text-white font-sans relative overflow-x-hidden pb-12"
    >
      <button
        @click="$router.back()"
        class="relative left-4.5 top-4 group mb-8 flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-blue-400 transition-colors bg-white/5 hover:bg-blue-500/10 px-4 py-2 rounded-xl border border-white/5 hover:border-blue-500/30 cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4 transform group-hover:-translate-x-1 transition-transform"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2.5"
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
        Voltar para a Lista
      </button>

      <div class="max-w-6xl mx-auto px-4 pt-8 relative z-10">
        <div class="flex flex-col md:flex-row gap-8 md:gap-12 items-start mt-5">
          <div class="w-full md:w-[380px] shrink-0 mx-auto md:mx-0">
            <div class="relative group rounded-2xl overflow-hidden border border-white/10">
              <img
                :src="anime.images.jpg.large_image_url"
                :alt="anime.title"
                class="w-full h-auto object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>

          <div class="flex flex-col gap-3 flex-1 w-full">
            <div class="mb-6">
              <h1 class="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                {{ anime.title }}
              </h1>
              <h4 class="text-lg font-mono text-blue-400/80 mt-2 tracking-wide">
                {{ anime.title_japanese }}
              </h4>
            </div>

            <div v-if="anime.genres" class="flex flex-wrap gap-2 mb-8">
              <span
                v-for="genre in anime.genres"
                :key="genre.mal_id"
                class="bg-white/5 text-gray-300 border border-white/10 px-3 py-1 rounded-lg text-xs font-semibold"
              >
                {{ genre.name }}
              </span>
            </div>

            <div class="flex flex-row gap-4 mb-8 w-full overflow-x-auto">
              <div
                class="bg-[#141414] border border-white/5 rounded-2xl p-4 flex-1 min-w-[100px] relative overflow-hidden"
              >
                <span class="text-[10px] uppercase font-bold tracking-widest text-gray-500 block"
                  >Score Global</span
                >
                <div class="flex items-baseline gap-1 mt-2">
                  <span class="text-yellow-400 text-lg">★</span>
                  <span class="text-2xl font-black text-white">{{ anime.score }}</span>
                </div>
              </div>

              <div
                class="bg-[#141414] border border-white/5 rounded-2xl p-4 flex-1 min-w-[100px] relative overflow-hidden"
              >
                <span class="text-[10px] uppercase font-bold tracking-widest text-gray-500 block"
                  >Duration</span
                >
                <div class="flex items-baseline gap-1 mt-2">
                  <span class="text-2xl font-black text-white">{{ anime.episodes }}</span>
                  <span class="text-xs text-gray-400 font-medium">EPs</span>
                </div>
              </div>

              <div
                class="bg-[#141414] border border-white/5 rounded-2xl p-4 flex-1 min-w-[120px] relative overflow-hidden"
              >
                <span class="text-[10px] uppercase font-bold tracking-widest text-gray-500 block"
                  >Status</span
                >
                <div class="mt-3">
                  <span
                    class="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wider"
                  >
                    {{ anime.status }}
                  </span>
                </div>
              </div>
            </div>

            <div class="border-t border-white/10 pt-6">
              <h3
                class="text-lg font-bold tracking-wider uppercase text-gray-400 mb-3 flex items-center gap-2"
              >
                <span class="w-1 h-4 bg-blue-500 rounded-full"></span>
                Sinopse
              </h3>
              <p class="text-gray-300 leading-relaxed text-justify selection:bg-blue-500/30">
                {{ anime.synopsis || 'Nenhuma sinopse disponível.' }}
              </p>
            </div>

            <div
              v-if="anime.trailer && anime.trailer.embed_url"
              class="border-t border-white/10 pt-6 w-full"
            >
              <h3
                class="text-lg font-bold tracking-wider uppercase text-gray-400 mb-4 flex items-center gap-2"
              >
                <span class="w-1 h-4 bg-red-500 rounded-full"></span>
                Trailer Oficial
              </h3>
              <div
                class="w-full aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black"
              >
                <iframe
                  :src="anime.trailer.embed_url"
                  class="w-full h-full"
                  allowfullscreen
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
