<template>
  <div v-if="visible" class="modal-overlay">
    <div class="modal-box">
      <p class="modal-message">{{ message }}</p>
      <div class="modal-actions">
        <button class="btn cancel" @click="cancel">닫기</button>
        <button class="btn confirm" @click="confirm">열기</button>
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

console.log(props.visible, props.message)
    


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
  z-index: 999;
}

.modal-box {
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  width: 90%;
  max-width: 360px;
  font-family: 'Noto Sans KR', sans-serif;
}

.modal-message {
  text-align: center;
  font-size: 16px;
  line-height: 1.5;
  margin-bottom: 24px;
}

.modal-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.btn {
  padding: 10px 20px;
  font-size: 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  background-color: #f2f2f2;
  transition: background-color 0.2s;
}

.btn:hover {
  background-color: #e0e0e0;
}

.confirm {
  background-color: #4CAF50;
  color: white;
}

.confirm:hover {
  background-color: #45a049;
}
</style>