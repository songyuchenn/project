<template>
  <div class="login-container">
    <input type="text" v-model="user.username" placeholder="用户名">
    <input type="password" v-model="user.password" placeholder="密码">
    <div class="btn">
      <button @click="click">登录</button>
    </div>
  </div>
</template>

<script setup>
import store from '../store';
import { useRouter,useRoute } from 'vue-router';
import { reactive } from 'vue';
import { showMessage } from '../utils/show';
const router = useRouter();
const route = useRoute();
let user = reactive({})
async function click(){
  try {
    const resp = await store.dispatch('Login',user);
    if(resp && resp.data){
      showMessage('success', '登录成功');
      if(route.query.returnURL){
        router.push(route.query.returnURL)
      }else{
        router.push('/')
      }
    }else{
      showMessage('error', '登录失败，请检查用户名和密码');
    }
  } catch (error) {
    showMessage('error', '登录失败，请稍后重试');
  }
}
</script>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 10px auto;
  height: 200px;
  padding: 30px;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border: 1px solid #e0e0e0;
}

.login-container {
  text-align: center;
}

.login-container input {
  width: 100%;
  max-width: 300px;
  margin-bottom: 20px;
  padding: 12px 16px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.login-container input:focus {
  outline: none;
  border-color: #409EFF;
}

.btn {
  display: flex;
  justify-content: center;
  margin-top: 5px;
}

button {
  width: 120px;
  height: 36px;
  background-color: #409EFF;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover {
  background-color: #66b1ff;
}

button:active {
  background-color: #3a8ee6;
}
</style>