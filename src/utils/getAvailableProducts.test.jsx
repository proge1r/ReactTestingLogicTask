import { describe, it, expect } from 'vitest';
import { getAvailableProducts } from './getAvailableProducts';

const mockProducts = [
  { id: 1, name: 'Laptop', price: 1000, rating: 4.8, inStock: true },
  { id: 2, name: 'Mouse', price: 50, rating: 4.2, inStock: false },
  { id: 3, name: 'Keyboard', price: 150, rating: 4.5, inStock: true },
  { id: 4, name: 'Monitor', price: 300, rating: 4.9, inStock: true },
];

describe('getAvailableProducts logic', () => {
  
  it('should filter out products that are out of stock', () => {
    const result = getAvailableProducts(mockProducts);
    expect(result).toHaveLength(3);
    expect(result.find(p => p.name === 'Mouse')).toBeUndefined();
  });

  it('should filter products by minPrice if provided', () => {
    const options = { minPrice: 200 };
    const result = getAvailableProducts(mockProducts, options);
    expect(result).toHaveLength(2);
    expect(result.every(p => p.price >= 200)).toBe(true);
  });

  it('should sort products by price in ascending order', () => {
    const options = { sortBy: 'price' };
    const result = getAvailableProducts(mockProducts, options);
    expect(result[0].price).toBe(150);
    expect(result[result.length - 1].price).toBe(1000);
  });

  it('should sort products by rating in descending order', () => {
    const options = { sortBy: 'rating' };
    const result = getAvailableProducts(mockProducts, options);
    expect(result[0].rating).toBe(4.9);
    expect(result[1].rating).toBe(4.8);
  });

  it('should return an empty array when input array is empty', () => {
    const result = getAvailableProducts([], { minPrice: 10 });
    expect(result).toEqual([]);
  });

});