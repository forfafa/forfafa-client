<template>
    <div class="main-content">

    <h1>Home Page</h1>
    <!-- Home content goes here -->
    <SiteFooter />
  </div>
</template>

<script>
import SiteFooter from '@/components/NavComponent.vue';

export default {
  name: 'HomePage',
  components: {
    SiteFooter,
  },
};
</script>