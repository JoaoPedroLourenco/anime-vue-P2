<script>
export default {
  name: 'AnimeCard',
  props: {
    anime: Object,
  },
  methods: {
    verDetalhes() {
      if (this.anime) {
        let id = this.anime.mal_id
        this.$router.push({ name: 'detalhes', params: { id } })
      }
    },
  },
}
</script>

<template>
  <div
    @click="verDetalhes()"
    class="group relative w-[300px] h-[500px] md:w-[580px] md:h-[300px] bg-[#1a1a1a] border border-white/10 rounded-2xl flex flex-col md:flex-row overflow-hidden shadow-2xl transition-all duration-300 hover:border-blue-500/50 hover:shadow-blue-500/10 hover:-translate-y-1 cursor-pointer"
  >
    <div
      class="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-0 group-hover:opacity-15 transition duration-500"
    ></div>

    <div class="relative w-full md:w-[190px] h-[200px] md:h-full overflow-hidden shrink-0">
      <img
        :src="anime.images.jpg.image_url"
        :alt="anime.title"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div
        class="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent opacity-60"
      ></div>
    </div>

    <div class="relative flex flex-col flex-1 p-5 text-white">
      <div class="flex justify-between items-start mb-3">
        <span
          class="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
        >
          {{ anime.status }}
        </span>
      </div>

      <div class="mb-4">
        <h2
          class="text-2xl font-black leading-tight mb-1 group-hover:text-blue-400 transition-colors line-clamp-1"
        >
          {{ anime.title }}
        </h2>
        <p class="text-gray-400 text-sm flex items-center gap-2">
          <span class="w-1.5 h-1.5 bg-gray-600 rounded-full"></span>
          {{ anime.episodes }} Episódios
        </p>
      </div>

      <div class="flex items-center gap-8 mb-4 py-4">
        <div class="flex flex-col">
          <div class="flex items-center gap-1.5">
            <span class="text-yellow-400 text-xl">★</span>
            <span class="text-2xl font-bold">{{ anime.score }}</span>
          </div>
          <span class="text-[10px] text-gray-500 uppercase tracking-widest font-semibold"
            >Score Global</span
          >
        </div>

        <div class="w-[1px] h-8 bg-white/10"></div>

        <div class="flex flex-col">
          <span class="text-2xl font-bold text-gray-200">{{ anime.rank }}</span>
          <span class="text-[10px] text-gray-500 uppercase tracking-widest font-semibold"
            >Ranking</span
          >
        </div>
      </div>

      <div class="flex flex-col flex-wrap gap-1.5 mb-4">
        <span class="text-[10px] text-gray-500 uppercase tracking-widest font-semibold"
          >Genres</span
        >
        <div class="flex gap-2">
          <span
            v-for="genre in anime.genres.slice(0, 3)"
            :key="genre.mal_id"
            class="bg-white/5 text-gray-300 border border-white/10 px-2 py-1 rounded-md text-[12px] font-medium tracking-wide"
          >
            {{ genre.name }}
          </span>
        </div>
      </div>

      <button
        class="absolute bottom-2 w-[90%] bg-white/5 hover:bg-blue-600 text-white font-bold py-2 rounded-xl border border-white/10 hover:border-transparent hover:cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 group/btn"
      >
        <span>Ver Detalhes</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-4 w-4 transform group-hover/btn:translate-x-1 transition-transform"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
</template>
