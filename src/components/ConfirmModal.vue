<template>
  <div v-if="visible" class="modal-overlay">
    <div class="modal-box">
      <p>{{ message }}</p>
      <div class="modal-actions">
        <button @click="confirm">열기</button>
        <button @click="cancel">취소</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  visible: Boolean,
  message: String
})
// 사용 예시
console.log(props.visible)



const emit = defineEmits(['confirm', 'cancel'])

function confirm() {
  emit('confirm')
}
function cancel() {
  emit('cancel')
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0; left: 0;
  width: 100vw; height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  display: flex; justify-content: center; align-items: center;
}
.modal-box {
  background: white;
  padding: 20px;
  border-radius: 8px;
  min-width: 300px;
}
.modal-actions {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>