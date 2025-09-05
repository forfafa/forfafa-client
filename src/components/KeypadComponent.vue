<template>

  <div class="keypad">
    <button v-for="num in numbers" :key="num" @click="pressKey(num)" class="keypad-button">
      {{ num }}
    </button>
    <button @click="backspace" class="keypad-button">
      <i class="fa-solid fa-delete-left"></i>
    </button>
  </div>
</template>

<script>
export default {
  name: 'KeypadComponent',
  props: {
    modelValue: String
  },
  emits: ['update:modelValue'],
  data() {
    return {
      numbers: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '','0']
    }
  },
  methods: {
    pressKey(num) {
      this.$emit('update:modelValue', this.modelValue + num)
    },
    backspace() {
      this.$emit('update:modelValue', this.modelValue.slice(0, -1))
    }
  }
}
</script>

<style scoped>

.keypad {
  //margin: 0;
  //padding: 0;
  //border:1px solid red;
  //width: 90vw;
  //height: 40vh;
  //position: fixed;
  //bottom:0;
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3열 */
  gap: 5px; /* 버튼 사이 간격 */
  width: 90vw;
  height: 32vh;
  position: fixed;
  bottom:20px;
}

.keypad-button {
  border:none;
  border-radius: 5px;
  //width: 27vw;
  //height: 8vh;
  //margin: 5px;
  font-size: 18px;
  background-color:#848f9a21;
  color:#000;
}

.keypad-button i {
  font-size: 24px;
  color:#5c5c5c;
}
</style>