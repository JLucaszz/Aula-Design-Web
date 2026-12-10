<template>
  <section class="home-page">
    <div class="hero-card">
      <p class="eyebrow">Seu próximo jogo começa aqui</p>
      <h1>Loja de Jogos</h1>
      <p>
        Explore uma seleção de jogos para diferentes plataformas, organize sua
        lista e mantenha suas escolhas sempre disponíveis.
      </p>
      <RouterLink to="/jogos" class="primary-button">
        Ver jogos
      </RouterLink>
    </div>
  </section>
</template>

<script>
import { RouterLink } from 'vue-router'

export default {
  name: 'HomeView',
  components: {
    RouterLink
  }
}
</script>
