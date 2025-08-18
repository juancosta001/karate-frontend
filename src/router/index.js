import { createRouter, createWebHistory } from 'vue-router';
import LoginForm from '../components/Login.vue';
import HomePage from '../views/Home.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,  // Página principal que muestra las noticias
  },
  {
    path: '/login',
    name: 'login',
    component: LoginForm,  // Página de login
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
