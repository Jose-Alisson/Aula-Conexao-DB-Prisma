import express, { json } from 'express'
import cors from 'cors'

const app = express()

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))

app.use(json())

function run() {
    app.listen(5050, () => {
        console.log("Está funcionando 👌")
    })
}

export { app, run }