import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

export default function CartItem({ onContinue }) {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  return <main className="content cart"><div className="page-heading"><p className="eyebrow">YOUR GREEN PICKS</p><h1>Shopping cart</h1><p>{totalQuantity} {totalQuantity === 1 ? 'plant' : 'plants'} in your cart</p></div>{items.length === 0 ? <p className="empty">Your cart is empty. Find a plant to bring home.</p> : <div className="cart-list">{items.map(item => <article className="cart-row" key={item.id}><img src={item.image} alt={item.name} /><div className="cart-details"><h2>{item.name}</h2><p>${item.price.toFixed(2)} each</p><div className="quantity"><button aria-label={`Decrease ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button><span aria-label="Quantity">{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button><button className="remove" onClick={() => dispatch(removeItem(item.id))}>Delete</button></div></div><strong>${(item.price * item.quantity).toFixed(2)}</strong></article>)}</div>}<div className="cart-summary"><span>Total cost</span><strong>${totalCost.toFixed(2)}</strong></div><div className="actions"><button className="secondary" onClick={onContinue}>Continue Shopping</button><button disabled={items.length === 0} onClick={() => alert('Checkout coming soon!')}>Checkout</button></div></main>;
}

