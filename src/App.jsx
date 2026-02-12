import { useState } from 'react';
import { getAvailableProducts } from './utils/getAvailableProducts';

const productsData = [
  { id: 1, name: 'Laptop', price: 1000, rating: 4.8, inStock: true },
  { id: 2, name: 'Mouse', price: 50, rating: 4.2, inStock: false },
  { id: 3, name: 'Keyboard', price: 150, rating: 4.5, inStock: true },
  { id: 4, name: 'Monitor', price: 300, rating: 4.9, inStock: true },
  { id: 5, name: 'Headphones', price: 200, rating: 3.5, inStock: true },
];

function App() {
  const [minPrice, setMinPrice] = useState(0);
  const [sortBy, setSortBy] = useState('price');

  const availableProducts = getAvailableProducts(productsData, {
    minPrice: Number(minPrice),
    sortBy: sortBy
  });

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Product List</h1>
      
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <label>
          Min Price:
          <input 
            type="number" 
            value={minPrice} 
            onChange={(e) => setMinPrice(e.target.value)} 
          />
        </label>

        <select onChange={(e) => setSortBy(e.target.value)} value={sortBy}>
          <option value="price">Sort by Price</option>
          <option value="rating">Sort by Rating</option>
        </select>
      </div>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {availableProducts.map(product => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>${product.price}</td>
              <td>{product.rating} ★</td>
              <td>In Stock</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {availableProducts.length === 0 && <p>No products found.</p>}
    </div>
  );
}

export default App;