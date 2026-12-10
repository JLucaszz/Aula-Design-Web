<script setup>
import { onMounted, ref, watch } from 'vue'

const STORAGE_KEY = 'minhas_noticias'
const noticias = ref([])

const noticiasIniciais = [
  { id: 1, titulo: 'Título 1', texto: 'Conteúdo da primeira notícia de exemplo.' },
  { id: 2, titulo: 'Título 2', texto: 'Conteúdo da segunda notícia de exemplo.' },
  { id: 3, titulo: 'Título 3', texto: 'Conteúdo da terceira notícia de exemplo.' },
  { id: 4, titulo: 'Título 4', texto: 'Conteúdo da quarta notícia de exemplo.' },
]

onMounted(() => {
  const noticiasSalvas = localStorage.getItem(STORAGE_KEY)

  if (noticiasSalvas) {
    noticias.value = JSON.parse(noticiasSalvas)
  } else {
    noticias.value = noticiasIniciais
  }
})

watch(
  noticias,
  (novasNoticias) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(novasNoticias))
  },
  { deep: true },
)

function excluirNoticia(id) {
  noticias.value = noticias.value.filter((noticia) => noticia.id !== id)
}
</script>

<template>
  <section class="page">
    <div class="page-heading">
      <div>
        <p class="eyebrow">Últimas atualizações</p>
        <h1>Notícias</h1>
      </div>
      <RouterLink to="/cadastrar" class="primary-button">Nova notícia</RouterLink>
    </div>

    <p v-if="noticias.length === 0" class="empty-state">
      Nenhuma notícia cadastrada. Adicione uma nova notícia para começar.
    </p>

    <div v-else class="news-grid">
      <article v-for="noticia in noticias" :key="noticia.id" class="card">
        <h2>{{ noticia.titulo }}</h2>
        <p>{{ noticia.texto }}</p>
        <button type="button" class="danger-button" @click="excluirNoticia(noticia.id)">
          Excluir
        </button>
      </article>
    </div>
  </section>
</template>
