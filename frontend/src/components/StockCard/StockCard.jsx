import './StockCard.css';

function StockCard({ name, price }){
    return(
        <div className='stock-card'>
            <h1 className='stock-name'>{name}</h1>
            <h1 className='stock-price'>${price}</h1>
        </div>
    );
}

export default StockCard;