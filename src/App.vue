<template>
  <div class="wrapper-boxed">
    <div class="site-wrapper">
      <AppHeader />
      <AppSlider />
      <AppMainContent />
      <AppAplySection />
      <AppNewsSection />
       <AppEventsSection />
      <AppFooter />
    </div>
  </div>
</template>

<script>
import AppHeader from './components/AppHeader.vue';
import AppSlider from './components/AppSlider.vue';
import AppMainContent from './components/AppMainContent.vue';
import AppFooter from './components/AppFooter.vue';
import AppAplySection from './components/AppAplySection.vue';
import AppEventsSection from './components/AppEventsSection.vue';
import AppNewsSection from './components/AppNewsSection.vue';

export default {
  name: 'App',
  components: {
    AppHeader,
    AppSlider,
    AppMainContent,
    AppFooter,
    AppAplySection,
    AppEventsSection,
    AppNewsSection
  }
};
</script>

<style>
@import './assets/styles.css';

/* Aquí puedes incluir estilos generales o específicos para el componente raíz */
</style>
