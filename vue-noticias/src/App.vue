<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="app-shell">
    <header class="site-header">
      <RouterLink to="/" class="brand">Portal de Notícias</RouterLink>

      <nav aria-label="Navegação principal">
        <RouterLink to="/">Notícias</RouterLink>
        <RouterLink to="/cadastrar">Cadastrar</RouterLink>
        <RouterLink to="/sobre">Sobre</RouterLink>
        <RouterLink to="/contato">Contato</RouterLink>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>

    <footer>
      <p>Projeto desenvolvido com Vue 3 e Vue Router.</p>
    </footer>
  </div>
</template>
