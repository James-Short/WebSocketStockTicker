import YahooFinance from 'yahoo-finance2';
import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 });
const yahooFinance = new YahooFinance();

const users = []
const stocks = ["AAPL", "GOOGL", "MSFT", "AMZN", "COST"];

wss.on('connection', (ws) => {
    users.push(ws);
    console.log("New user connected")
    console.log(users)
    ws.send(JSON.stringify({message: "User successfully connected"}));

    ws.on('close', () => {
        users.splice(users.indexOf(ws), 1);
    })
})



const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

while(true){
    for(const stock of stocks){
        const { ask } = await yahooFinance.quote(stock);
        for(const user of users)
            user.send(JSON.stringify({ type: 'stock-update', name: stock, price: ask }))
        console.log(stock + ": $" + ask);
        await sleep(1000);
    }
}