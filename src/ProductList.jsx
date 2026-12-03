import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

const categories = [
  { name: 'Easy Care', plants: [
    { id: 'snake', name: 'Snake Plant', price: 18, description: 'A sculptural favorite that thrives on neglect.', image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bbf?auto=format&fit=crop&w=800&q=80' },
    { id: 'pothos', name: 'Golden Pothos', price: 15, description: 'Heart-shaped leaves and trailing vines.', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=800&q=80' },
  ] },
  { name: 'Statement Plants', plants: [
    { id: 'monstera', name: 'Monstera', price: 30, description: 'Iconic split leaves for a tropical touch.', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80' },
    { id: 'rubber', name: 'Rubber Plant', price: 25, description: 'Glossy foliage with a bold presence.', image: 'https://images.unsplash.com/photo-1509423350716-97f2360af2e4?auto=format&fit=crop&w=800&q=80' },
  ] },
  { name: 'Small Spaces', plants: [
    { id: 'succulent', name: 'Succulent', price: 12, description: 'A compact companion for sunny shelves.', image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?auto=format&fit=crop&w=800&q=80' },
    { id: 'fern', name: 'Boston Fern', price: 20, description: 'Soft, lush fronds for a fresh green corner.', image: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=800&q=80' },
  ] },
];

export default function ProductList() {
  const dispatch = useDispatch();
  const items = useSelector(state => state.cart.items);
  return <main className="content"><div className="page-heading"><p className="eyebrow">FIND YOUR GREEN</p><h1>Plants for every space.</h1><p>Discover a new favorite and let your home grow.</p></div>{categories.map(category => <section key={category.name} className="category"><h2>{category.name}</h2><div className="grid">{category.plants.map(plant => { const added = items.some(item => item.id === plant.id); return <article className="card" key={plant.id}><img src={plant.image} alt={plant.name} /><div className="card-body"><div className="card-title"><h3>{plant.name}</h3><strong>${plant.price.toFixed(2)}</strong></div><p>{plant.description}</p><button disabled={added} onClick={() => dispatch(addItem(plant))}>{added ? 'Added to Cart' : 'Add to Cart'}</button></div></article>; })}</div></section>)}</main>;
}

