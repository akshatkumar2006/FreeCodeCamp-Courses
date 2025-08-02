const express = require('express');

const app = express();

// index route
app.get('/', (req, res)=>{
    res.send('Hello World!');
})

// app.get('/example', (req, res)=>{
//     res.send('This is an example route');
// })

// app.get('/example/:name/:age', (req, res)=>{
//     console.log(req.params); // when you need absolute must parameters
//     console.log(req.query); // when you have optional parameters
//     res.send(req.params.name + ':' + req.params.age);
// })

app.listen(3000)