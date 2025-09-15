<template>
  <div class="container">
    <component
      :is="currentStep === 'search' ? RegionSearch : LocationPage"
      :region="selectedRegion"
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
const selectedRegion = ref(null)

function goToMap(region) {
  selectedRegion.value = region
  currentStep.value = 'map'
}

function goToSearch() {
  currentStep.value = 'search'
  selectedRegion.value = null // 지역 재설정 시 선택된 지역 정보 초기화
}
</script>