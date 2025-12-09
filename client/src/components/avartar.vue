<template>
  <div class="avartar-container">
    <img class="avartar" :src="url" alt="avartar" :style="{width:size+'px',height:size+'px'}">
  </div>
</template>

<script setup>
const props = defineProps({
  url:{
    type:String
  },
  size:{
    type:Number,
  }
})
</script>

<style scoped>
.avartar-container {
  display: flex;
  align-items: center;
  justify-content: center;
}

.avartar {
  border-radius: 100%;
  object-fit: cover;
  position: static;
}
</style>