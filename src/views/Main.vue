<template>
  <div>
    <h1>Main Page</h1>
    <!-- Main content goes here -->
    <Footer />
  </div>
</template>

<script>
import Footer from '@/components/NavComponent.vue';

export default {
  name: 'Main',
  components: {
    Footer,
  },
};
</script>
