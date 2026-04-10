require("dotenv").config()

const express = require("express");
const cors = require("cors");


const app = express();
app.use(cors());

const PORT = process.env.PORT || 3000

app.get('/', (req, res)=>{
    res.send("Servidor rodando localmente")
})

app.get('/info', (req, res)=>{
    res.json({


escola: process.env.ESCOLA,
curso: process.env.CURSO,
professor: process.env.PROFESSOR,
ambiente: process.env.AMBIENTE


    })
})

app.get('/alunos', (req, res)=>{
    res.json(
        [
            {nome:"João"},
            {nome:"Maria"},
            {nome:"Pedro"}

        ]
    )
})

























//AQUI É PRA RODAR O SERVIDOR
app.listen(PORT, ()=>{
    console.log(`Rodando em http://localhost:${PORT}`)
})

