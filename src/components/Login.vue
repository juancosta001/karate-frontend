<template>
  <div>
    <div v-if="isLoading">
      <h2>Cargando...</h2>
      <p>Autenticando usuario...</p>
    </div>
    <div v-else-if="error">
      <h2>Error de autenticación</h2>
      <p>{{ error }}</p>
      <button @click="retryLogin">Reintentar</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoginForm',
  data() {
    return {
      email: process.env.VUE_APP_API_EMAIL || '',
      password: process.env.VUE_APP_API_PASSWORD || '',
      isLoading: true,
      error: null
    };
  },
  async mounted() {
    // Login automático al montar el componente
    await this.login();
  },
  methods: {
    async login() {
      try {
        this.isLoading = true;
        this.error = null;
        
        // Enviar las credenciales directamente
        const response = await this.$axios.post('/login', {
          email: this.email,
          password: this.password,
        }, {
          withCredentials: true // Asegurar que se envíen las cookies
        });

        console.log('Respuesta del login:', response.data); // Para debug
        
        // Guardamos el token en localStorage
        localStorage.setItem('token', response.data.token);
        
        console.log('Token guardado:', localStorage.getItem('token')); // Para debug

        // Redirigimos al usuario a la página principal después del login
        this.$router.push('/');
      } catch (error) {
        console.error('Error al iniciar sesión:', error);
        
        this.isLoading = false;
        
        if (error.response) {
          console.log('Error response:', error.response.data);
          this.error = `Error: ${error.response.data.message || 'Credenciales incorrectas'}`;
        } else {
          this.error = 'Error de conexión';
        }
      }
    },
    
    async retryLogin() {
      await this.login();
    }
  },
};
</script>
