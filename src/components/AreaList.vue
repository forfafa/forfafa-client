<template>
  <div>
    <h1>동네 선택 리스트</h1>
    <ul>
      <li v-for="neighborhood in neighborhoods" :key="neighborhood.id">
        {{ neighborhood.name }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      neighborhoods: ['fraises','banane']
    }
  }

}
</script>
