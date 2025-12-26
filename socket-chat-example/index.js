const express = require('express');
const {createServer} = require('node:http');
const {join} = require('node:path');
const {Server} = require('socket.io');

const app = express();
const server = createServer(app);
const io = new Server(server);

app.get('/',(req,res)=>{
    res.sendFile(join(__dirname, 'index.html'));
});

io.on('connection', (socket) => {
    socket.on('chat message', (msg)=>{
        console.log('CHAT', msg);
        io.emit('chat message', msg);
    });

    socket.on('test message', (msg)=>{
        console.log('TEST', msg);
        io.emit('test message', msg);
    });
});

server.listen(3000,()=>{
    console.log('server running');
});