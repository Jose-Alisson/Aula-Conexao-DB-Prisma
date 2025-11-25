import { z } from "zod";
import { client } from "./connection";
import { httpManager, withValidate } from "./httpManager.js";

const validation = z.object({
    id: z.number().nullable().optional(),
    name: z.string().min(2, { error: "O Nome deve ser maior ou igual a 2 caracteres" }).max(100, { error: "O Nome deve ser menor que 100 caracteres" }),
    casa: z.object({
        endereco: z.string().min(5).max(200)
    })
})

const http = httpManager('/pessoa')

http.register({
    method: 'post',
    path: '/create',
    middleware: [withValidate(validation)],
    handler: async (req, res) => {
        const pessoa = await client.pessoa.create({
            data: {
                ...req.body,
                casa: {
                    create: {
                        ...req.body.casa
                    }
                }
            },
        })

        return `Criado com sucesso ${pessoa.name}`
    }
})

http.register({
    method: 'get',
    path: '/list',
    middleware: [],
    handler: async (req, res) => {
        return await client.pessoa.findMany({
            include: {
                casa: true
            }
        })
    }
})