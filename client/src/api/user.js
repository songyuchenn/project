async function dealy(duration) {
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve('suc')
        },duration)
    })
}
async function  Login(user_name,password) {
    await dealy(1000);
    let user = {
        name:'宋雨辰',
        id:'9527'
    }
    if(user_name == 'admin' && password == '123123'){
        localStorage.setItem('user',JSON.stringify(user))
        return user;
    }else{
        return null
    }
}

async function LoginOut(){
    await dealy(1000);
    localStorage.removeItem('user')
}

async function whoAmi(){
    await dealy(1000);
    if(localStorage.getItem('user')){
        return JSON.parse(localStorage.getItem('user'))
    }else{
        return null
    }
}

export {Login,LoginOut,whoAmi}