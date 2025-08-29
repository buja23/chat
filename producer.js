require("dotenv").config();
const amqp = require('amqplib')

const RABBIT_URL = process.env.RABBIT_URL;
const QUEUE = process.env.QUEUE;

async function publicarNotificacao(numPedido, Mensagem) {

    const conn = await amqp.connect(RABBIT_URL)
    const ch = await conn.createChannel()
    //se não existir cria a fila ou conecta
    await ch.assertQueue(QUEUE, { durable: true })// durable para que a fila exista mesmo se a fila for fechada

    const payload = {
        numPedido,
        Mensagem,
        status: 'Postado'
    }

    ch.sendToQueue(QUEUE, Buffer.from(JSON.stringify(payload)), { persistent: true })
}

const numPedido = process.argv[2]
const Mensagem = `Pedido numero ${numPedido} foi postado!`

publicarNotificacao({numPedido, Mensagem})