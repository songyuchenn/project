import axios from "axios";
async function postComment(username,comment,date,type){
    const resp = await axios.post('api/comment',{
        username,
        comment,
        type,
        date,
    });
    return resp
}
async function getComment(id,type){
    const resp = await axios.get('api/comment',{
        params:{
            type,
            id,
        }
    })
    return resp;
}

export {postComment,getComment}