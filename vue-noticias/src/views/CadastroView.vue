<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

const STORAGE_KEY = 'minhas_noticias'
const router = useRouter()

const formulario = reactive({
  titulo: '',
  texto: '',
})

function salvarNoticia() {
  const noticiasSalvas = localStorage.getItem(STORAGE_KEY)
  const noticias = noticiasSalvas ? JSON.parse(noticiasSalvas) : []

  noticias.push({
    id: Date.now(),
    titulo: formulario.titulo.trim(),
    texto: formulario.texto.trim(),
  })

  localStorage.setItem(STORAGE_KEY, JSON.stringify(noticias))
  router.push('/')
}
</script>

<template>
  <section class="page narrow-page">
    <p class="eyebrow">Compartilhe uma atualização</p>
    <h1>Cadastrar notícia</h1>

    <form class="form-card" @submit.prevent="salvarNoticia">
      <label for="titulo">Título</label>
      <input
        id="titulo"
        v-model="formulario.titulo"
        type="text"
        required
        maxlength="100"
        placeholder="Digite o título da notícia"
      />

      <label for="texto">Texto</label>
      <textarea
        id="texto"
        v-model="formulario.texto"
        required
        rows="7"
        placeholder="Escreva o conteúdo da notícia"
      ></textarea>

      <button type="submit" class="primary-button">Salvar notícia</button>
    </form>
  </section>
</template>
