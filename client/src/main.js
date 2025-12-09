import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
// 导入 Element Plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

store.dispatch('whoAmi')
const app = createApp(App)
app.use(router)
app.use(store)
// 使用 Element Plus
app.use(ElementPlus)
app.mount('#app')
