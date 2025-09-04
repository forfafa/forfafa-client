<template>
  <div class="container">
    <component
      :is="currentStep === 'search' ? RegionSearch : LocationPage"
      @region-selected="goToMap"
      @reset-region="goToSearch"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import RegionSearch from './RegionSearch.vue'
import LocationPage from './LocationPage.vue'


const currentStep = ref('search')

function goToMap() {
  currentStep.value = 'map'
}

function goToSearch() {
  currentStep.value = 'search'
}
</script>