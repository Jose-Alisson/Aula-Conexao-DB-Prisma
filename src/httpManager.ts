import { Request, Response } from 'express'
import { app } from './server.js'
import z from 'zod';

const ex = app

function withValidate(data: z.ZodObject<any>) {
    return (request: Request, response: Response, next: () => void) => {

        let pessoa = data.safeParse(request.body)

        if (!pessoa.success) {
            const errors = pessoa.error?.issues.map(err => ({
                field: err.path.join('.'),
                message: err.message
            }));

            response.status(400).send({ errors });

            return
        }
        next()
    }
}

function httpManager(basePath?: string) {
    return {
        register: (data: {
            method: 'get' | 'post' | 'put' | 'delete',
            path: string,
            middleware: any,
            handler: ((req: Request, res: Response) => any | void)
        }
        ) => {

            ex[data.method || 'get'](`${basePath}${data.path}`, data.middleware, async (request, response) => {
                const handlerResult = await data.handler(request, response)
                try {
                    response.send(handlerResult ? handlerResult : "")
                } catch (error) {
                    console.error("Erro ao enviar resposta:", error);
                }
            })
        }
    }
}



export { httpManager, withValidate }