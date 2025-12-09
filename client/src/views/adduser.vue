<template>
  <div class="adduser-container">
    <input type="text" v-model="user.username" placeholder="用户名">
    <input type="password" v-model="user.psw1" placeholder="密码">
    <input type="password" v-model="user.psw2" placeholder="重复密码">
    <div class="btn" @click="click">
      <button>注册</button>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue';
import { addUser } from '../api/user2';
import store from '../store';
import { useRouter } from 'vue-router';
import { showMessage } from '../utils/show';
const router = useRouter()
let user = reactive({})


async function click(){
    if(user.psw1 == user.psw2){
      try {
        await store.dispatch('addUser',{username:user.username,password:user.psw1})
        showMessage('success', '注册成功');
        router.push('/')
      } catch (error) {
        showMessage('error', '注册失败，请稍后重试');
      }
    }else{
        showMessage('warning', '两次输入的密码不一致');
    }
}
</script>

<style scoped>
.adduser-container {
  max-width: 400px;
  margin: 10px auto;
  height: 250px;
  padding: 30px;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border: 1px solid #e0e0e0;
}

.adduser-container {
  text-align: center;
}

.adduser-container input {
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

.adduser-container input:focus {
  outline: none;
  border-color: #67c23a;
}

.btn {
  display: flex;
  justify-content: center;
  margin-top: 5px;
}

button {
  width: 120px;
  height: 36px;
  background-color: #67c23a;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover {
  background-color: #85ce61;
}

button:active {
  background-color: #5daf34;
}
</style>