import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import axios from 'axios';

// Configura Axios para que apunte a tu backend Laravel
axios.defaults.baseURL = 'http://localhost:8000/api';
axios.defaults.withCredentials = true; // Para cookies CSRF

// Interceptor para manejar CSRF tokens
axios.interceptors.request.use(
  async (config) => {
    // Para login, primero obtener CSRF cookie
    if (config.url === '/login' || config.url === '/register') {
      try {
        await axios.get('http://localhost:8000/sanctum/csrf-cookie', {
          withCredentials: true
        });
      } catch (error) {
        console.error('Error obteniendo CSRF:', error);
      }
    }
    
    // Para rutas protegidas, incluir token de autorización
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Headers necesarios
    config.headers['Accept'] = 'application/json';
    config.headers['Content-Type'] = 'application/json';
    config.headers['X-Requested-With'] = 'XMLHttpRequest';
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

const app = createApp(App);

// Usar el router
app.use(router);

// Hacer Axios disponible globalmente en Vue
app.config.globalProperties.$axios = axios;

app.mount('#app');
