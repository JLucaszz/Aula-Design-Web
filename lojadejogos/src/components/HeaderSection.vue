<template>
  <header class="site-header">
    <RouterLink to="/" class="brand">Loja de Jogos</RouterLink>

    <nav aria-label="Navegação principal">
      <RouterLink to="/">Início</RouterLink>
      <RouterLink to="/jogos">Jogos</RouterLink>
    </nav>
  </header>
</template>

<script>
import { RouterLink } from 'vue-router'

export default {
  name: 'HeaderSection',
  components: {
    RouterLink
  }
}
</script>
