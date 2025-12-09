const express = require('express');
const cookie_parser = require('cookie-parser')
const user = require('./router/user.js')
const comment = require('./router/comment.js')
const app = express();

// 解析请求体
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(cookie_parser())
app.use('/api', user)
app.use('/api', comment)

app.listen('9527', () => {
    console.log('端口9527正在监听网络请求');
})