import { useRef, useEffect } from 'react';
import './App.css'
import StockCard from './components/StockCard/StockCard';
import { useState } from 'react';

function App() {
  const ws = useRef(null);
  const [stocks, setStocks] = useState([{name: 'AAPL', price : null}, {name: 'GOOGL', price : null}, {name: 'MSFT', price : null}, {name: 'AMZN', price : null}, {name: 'COST', price : null}]);

  useEffect(() => {
    ws.current = new WebSocket('ws://localhost:8080');
    ws.current.onmessage = (message) => {
      const data = JSON.parse(message.data)
      if(data.type == "stock-update"){
        const { name, price } = data;
        setStocks(prevStocks => prevStocks.map(stock => {
          if(stock.name === name){
            return{
              name: name,
              price: price,
            };
          }
          return stock;
        }))
      }
    }
  }, []);

  return(
    <>
      {stocks.map(({name, price}, index) => (
        <StockCard key={name} name={name} price={price}/>
      ))}
    </>
  );
}

export default App
