import { createRouter, createWebHistory } from 'vue-router'
import CadastroView from '../views/CadastroView.vue'
import ContatoView from '../views/ContatoView.vue'
import NoticiasView from '../views/NoticiasView.vue'
import SobreView from '../views/SobreView.vue'

const routes = [
  {
    path: '/',
    name: 'noticias',
    component: NoticiasView,
  },
  {
    path: '/cadastrar',
    name: 'cadastro',
    component: CadastroView,
  },
  {
    path: '/sobre',
    name: 'sobre',
    component: SobreView,
  },
  {
    path: '/contato',
    name: 'contato',
    component: ContatoView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
