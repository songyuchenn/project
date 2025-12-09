import axios from "axios";
async function Login(username,password){
    const resp = await axios.post('api/user',{
        username,
        password
    });
    return resp;
}
async function whoAmi(){
    const resp = await axios.get('api/user');
    return resp
}
async function Logout(){
   const resp = axios.delete('api/user');
   return resp
}
async function addUser(username,password) {
    const resp = await axios.post('api/adduser',{
        username,
        password,
    })
    return resp
}




export {Login,whoAmi,Logout,addUser}