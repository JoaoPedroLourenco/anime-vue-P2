<script>
import axios from 'axios'
import AnimeCard from '../components/AnimeCard.vue'

export default {
  name: 'ListView',
  components: {
    AnimeCard,
  },
  data() {
    return {
      animes: [],
      limit: 12,
      total: 0,
      page: 1,
      busca: '',
      loading: true,
    }
  },

  mounted() {
    this.listarAnimes()
  },
  watch: {
    page(newPage) {
      this.listarAnimes()
    },
  },
  methods: {
    async listarAnimes() {
      this.loading = true

      const api = axios.create({
        baseURL: `https://api.jikan.moe/v4/anime`,
      })

      try {
        let resposta = await api.get('', {
          params: {
            page: this.page,
            limit: this.limit,
            q: this.busca,
          },
        })

        this.animes = resposta.data.data
        this.total = resposta.data.pagination.items.total
      } catch (erro) {
        console.log(erro)
      } finally {
        this.loading = false
      }
    },
    fazerBusca() {
      this.page = 1
      this.listarAnimes()
    },
  },
}
</script>

<template>
  <div class="flex flex-col">
    <div class="w-full px-18 py-20">
      <h1
        class="text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-white via-blue-400 to-purple-500 text-transparent bg-clip-text pb-10 text-center"
      >
        Catálogo de Animes
      </h1>

      <div class="flex flex-col md:flex-row items-stretch md:items-center gap-3 w-full">
        <div class="relative flex-1">
          <input
            v-model="busca"
            type="text"
            placeholder="Busque um anime pelo nome..."
            class="w-full h-[52px] bg-white/5 text-white placeholder-gray-500 text-sm md:text-base px-4 border border-white/10 rounded-xl outline-none transition-all duration-300 focus:border-blue-500/50 focus:bg-white/[0.08] focus:ring-4 focus:ring-blue-500/10"
          />
        </div>

        <button
          @click="fazerBusca()"
          class="h-[52px] px-6 rounded-xl bg-blue-600/10 hover:bg-blue-600 text-blue-400 hover:text-white font-semibold border border-blue-500/30 hover:border-transparent transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group shadow-lg hover:shadow-blue-500/10"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5 transform group-hover:scale-110 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2.5"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <span>Pesquisar</span>
        </button>
      </div>
    </div>

    <div v-if="loading" class="w-full flex flex-col items-center justify-center py-20 gap-4">
      <div
        class="h-12 w-12 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-spin"
      ></div>
      <p class="text-gray-400 font-medium text-sm animate-pulse">Carregando...</p>
    </div>

    <div v-else class="w-full flex justify-center gap-4 flex-wrap">
      <div v-for="anime in animes" :key="anime.mal_id">
        <AnimeCard :anime="anime" />
      </div>
    </div>

    <div class="flex items-center justify-center gap-4 pt-15 pb-10 select-none">
      <button
        @click="page--"
        :disabled="page === 1"
        class="group flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-semibold text-gray-300 transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-white/5 disabled:hover:border-white/10 disabled:hover:text-gray-300 hover:bg-blue-600/10 hover:border-blue-500/30 hover:text-blue-400"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4 transform group-hover:-translate-x-0.5 transition-transform"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2.5"
            d="M15 19l-7-7 7-7"
          />
        </svg>
        <span>Anterior</span>
      </button>

      <div
        class="bg-[#141414] border border-white/5 px-4 py-2.5 rounded-xl min-w-[100px] text-center shadow-md"
      >
        <span
          class="text-xs uppercase font-bold tracking-widest text-gray-500 block leading-none mb-1"
          >Página</span
        >
        <span class="text-base font-black text-white font-mono">{{ page }}</span>
      </div>

      <button
        @click="page++"
        class="group flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-semibold text-gray-300 transition-all duration-200 cursor-pointer hover:bg-blue-600/10 hover:border-blue-500/30 hover:text-blue-400"
      >
        <span>Próxima</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4 transform group-hover:translate-x-0.5 transition-transform"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2.5"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>
    </div>
  </div>
</template>
