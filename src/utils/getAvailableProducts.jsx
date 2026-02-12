export const getAvailableProducts = (products, options = {}) => {
  if (!products || products.length === 0) {
    return [];
  }

  // filtering
  let filteredProducts = products.filter((product) => {
    const isAvailable = product.inStock !== false;
    const meetsMinPrice = options.minPrice !== undefined 
      ? product.price >= options.minPrice 
      : true;

    return isAvailable && meetsMinPrice;
  });

  //sorting
  if (options.sortBy === "price") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (options.sortBy === "rating") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  return filteredProducts;
};