import { createStore } from "vuex";
import * as user2 from '../api/user2.js'
const store = createStore({
    getters:{
        status(state){
            if(state.loading){
                return 'loading'
            }else if(state.user){
                return 'login'
            }else{
                return 'unlog'
            }
        }
    },
    state:{
        loading:false,
        user:null
    },
    mutations:{
        setLoading(state,payload){
            state.loading = payload
        },
        setUser(state,payload){
            state.user = payload
        }
    },
    actions:{
        async Login(ctx,payload){
            ctx.commit('setLoading',true);
            const resp = await user2.Login(payload.username,payload.password);
            console.log(resp)
            if(resp){
                ctx.commit('setUser',resp.data);
                ctx.commit('setLoading',false)
            }else{
                console.log('登录失败')
                ctx.commit('setLoading',false)
            }
            return resp
        },
        async Loginout(ctx){
            ctx.commit('setLoading',true);
            const resp = await user2.Logout();
            console.log(resp)
            ctx.commit('setUser',null);
            ctx.commit('setLoading',false)
        },
        async whoAmi(ctx,payload){
            ctx.commit('setLoading',true);
            const resp = await user2.whoAmi()
            //console.log(resp.data)
            if(resp.data){
                ctx.commit('setUser',resp.data)
                ctx.commit('setLoading',false)
            }else{
                ctx.commit('setUser',null);
                ctx.commit('setLoading',false)
            }
        },
        async addUser(ctx,payload){
            ctx.commit('setLoading',true);

            const resp = await user2.addUser(payload.username,payload.password);
            if(resp.data){
                ctx.commit('setUser',resp.data)
                ctx.commit('setLoading',false)
            }else{
                ctx.commit('setUser',null)
                ctx.commit('setLoading',false)
            }
        }
        
    }
});
window.$store = store
export default store