<template>
  <section class="page">
    <div class="page-heading">
      <div>
        <p class="eyebrow">Catálogo</p>
        <h1>Jogos disponíveis</h1>
      </div>
      <span class="game-count">{{ jogos.length }} jogo(s)</span>
    </div>

    <form class="game-form" @submit.prevent="adicionarJogo">
      <div class="form-field">
        <label for="nome">Nome do jogo</label>
        <input
          id="nome"
          v-model.trim="novoJogo.nome"
          type="text"
          required
          placeholder="Ex.: Horizon Forbidden West"
        >
      </div>

      <div class="form-field">
        <label for="plataforma">Plataforma</label>
        <input
          id="plataforma"
          v-model.trim="novoJogo.plataforma"
          type="text"
          required
          placeholder="Ex.: PS5"
        >
      </div>

      <div class="form-field">
        <label for="preco">Preço</label>
        <input
          id="preco"
          v-model.number="novoJogo.preco"
          type="number"
          min="0"
          step="0.01"
          required
          placeholder="Ex.: 199.90"
        >
      </div>

      <button type="submit" class="primary-button">Adicionar jogo</button>
    </form>

    <p v-if="jogos.length === 0" class="empty-state">
      Nenhum jogo cadastrado. Use o formulário acima para adicionar o primeiro.
    </p>

    <div v-else class="games-grid">
      <article v-for="jogo in jogos" :key="jogo.id" class="game-card">
        <div>
          <p class="platform">{{ jogo.plataforma }}</p>
          <h2>{{ jogo.nome }}</h2>
          <p class="price">{{ formatarPreco(jogo.preco) }}</p>
        </div>
        <button
          type="button"
          class="danger-button"
          @click="excluirJogo(jogo.id)"
        >
          Excluir
        </button>
      </article>
    </div>
  </section>
</template>

<script>
import { onMounted, reactive, ref, watch } from 'vue'

const STORAGE_KEY = 'loja_jogos_lista'

const jogosIniciais = [
  { id: 1, nome: 'The Legend of Zelda', plataforma: 'Nintendo Switch', preco: 299.9 },
  { id: 2, nome: 'God of War Ragnarök', plataforma: 'PS5', preco: 249.9 },
  { id: 3, nome: 'Forza Horizon 5', plataforma: 'Xbox Series X', preco: 199.9 }
]

export default {
  name: 'JogosView',
  setup() {
    const jogos = ref([])
    const novoJogo = reactive({
      nome: '',
      plataforma: '',
      preco: ''
    })

    onMounted(() => {
      const jogosSalvos = localStorage.getItem(STORAGE_KEY)

      if (jogosSalvos) {
        jogos.value = JSON.parse(jogosSalvos)
      } else {
        jogos.value = jogosIniciais
      }
    })

    watch(
      jogos,
      (jogosAtualizados) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(jogosAtualizados))
      },
      { deep: true }
    )

    function adicionarJogo() {
      jogos.value.push({
        id: Date.now(),
        nome: novoJogo.nome,
        plataforma: novoJogo.plataforma,
        preco: Number(novoJogo.preco)
      })

      novoJogo.nome = ''
      novoJogo.plataforma = ''
      novoJogo.preco = ''
    }

    function excluirJogo(id) {
      jogos.value = jogos.value.filter((jogo) => jogo.id !== id)
    }

    function formatarPreco(preco) {
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
      }).format(preco)
    }

    return {
      jogos,
      novoJogo,
      adicionarJogo,
      excluirJogo,
      formatarPreco
    }
  }
}
</script>
