import { createRouter,createWebHistory } from "vue-router";
import { showMessage } from "../utils/show";
import store from "../store";
import home from "../views/home.vue";
import about from "../views/about.vue";
import news from "../views/news.vue";
import login from "../views/login.vue";
import adduser from "../views/adduser.vue";
import comment from "../views/comment.vue";
import detail from "../views/detail.vue";
const routes = [
    {
        name:'home',
        path:'/',
        component:home
    },
    {
        name:'about',
        path:'/about',
        component:about,
        meta:{
            auth:true
        }
    },
    {
        name:'news',
        path:'/news',
        component:news,
        meta:{
            auth:true
        }
    },
    {
        name:'login',
        path:'/login',
        component:login
    },
    {
        name:'adduser',
        path:'/adduser',
        component:adduser
    },
    {
        name:'comment',
        path:'/comment',
        component:comment
    },
    {
        name:'detail',
        path:'/detail/:id',
        component:detail
    }
]
const router = createRouter({
    history:createWebHistory(),
    routes,
})
router.beforeEach((to,from,next)=>{
    if(to.meta.auth){
        if(store.getters.status == 'loading'){

        }
        if(store.getters.status == 'unlog'){
            showMessage('warning','请登录')
            next({
                query:{
                    returnURL:to.path
                },
                path:'/login'
            })
        }
        if(store.getters.status == 'login'){
            next()
        }
    }else{
        next()
    }
})
export default router