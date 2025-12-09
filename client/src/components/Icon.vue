<template>
  <div class="icon-container">
    <span class="iconfont" :class="result" :style="{fontSize:size+'px'}"></span>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const classMap ={
  "login":"icon-denglu",
  "dialog":"icon-duihuakuang",
  "about":"icon-guanyu",
  "comment":"icon-liuyanban-05",
  "home":"icon-shouyechangguishouye"
}
const props = defineProps({
  type:{
    type:String
  },
  size:{
    type:Number
  }
})
const result = computed(()=>{

  return classMap[props.type]
})
</script>

<style scoped>
@import url('../assets/font_yfvfk8b9nbr/iconfont.css');
</style>