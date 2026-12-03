import { useState } from 'react';
import { useSelector } from 'react-redux';
import AboutUs from './AboutUs';
import ProductList from './ProductList';
import CartItem from './CartItem';

export default function App() {
  const [page, setPage] = useState('home');
  const count = useSelector(state => state.cart.items.reduce((sum, item) => sum + item.quantity, 0));
  if (page === 'home') return <main className="landing"><div className="landing-inner"><div className="landing-title"><p className="eyebrow">WELCOME TO</p><h1>Paradise<br/>Nursery<span>.</span></h1><p>Where green feels like home.</p><button onClick={() => setPage('products')}>Get Started <span aria-hidden="true">→</span></button></div><AboutUs /></div></main>;
  return <><header className="header"><button className="brand" onClick={() => setPage('home')}>✳ <span>Paradise Nursery<small>PLANTS FOR YOUR PLACE</small></span></button><nav aria-label="Main navigation"><button onClick={() => setPage('products')}>Plants</button><button className="cart-link" onClick={() => setPage('cart')} aria-label={`Shopping cart, ${count} items`}>Cart <span>{count}</span></button></nav></header>{page === 'products' ? <ProductList /> : <CartItem onContinue={() => setPage('products')} />}</>;
}

