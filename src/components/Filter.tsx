import React, { useState } from 'react';
import type { Category } from '../types/index';


interface Props {
  onFilterCategory: (category: Category | 'all') => void;
  onFilterPrice: (priceRange: { min: number; max: number }) => void;
}

export const Filter = ({ onFilterCategory, onFilterPrice }: Props) => {

  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');


  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const category = e.target.value as Category | 'all';
    onFilterCategory(category);
  };


  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMinPrice(e.target.value);
  };
  

  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMaxPrice(e.target.value);
  };

  const handleApplyPriceFilter = () => {
    const min = minPrice === '' ? 0 : parseFloat(minPrice);
    const max = maxPrice === '' ? Infinity : parseFloat(maxPrice);
    onFilterPrice({ min, max });
  };

  return (
    <div className="filter-controls">
    
      <div className="filter-group">
        <label>Danh mục: </label>
        <select onChange={handleCategoryChange}>
          <option value="all">Tất cả</option>
         
          {['Điện tử', 'Thời trang', 'Gia dụng', 'Khác'].map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Giá từ: </label>
        <input
          type="number"
          value={minPrice}
          onChange={handleMinPriceChange}
          placeholder="Min"
        />
        <label> đến: </label>
        <input
          type="number"
          value={maxPrice}
          onChange={handleMaxPriceChange}
          placeholder="Max"
        />
        <button onClick={handleApplyPriceFilter}>Lọc giá</button>
      </div>
    </div>
  );
};