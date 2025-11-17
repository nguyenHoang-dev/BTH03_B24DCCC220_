import React, { useState } from 'react';


interface Props {
  onSearch: (searchTerm: string) => void;
}

export const SearchBar = ({ onSearch }: Props) => {
  const [query, setQuery] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    

    onSearch(newQuery); 
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Tìm kiếm theo tên sản phẩm..."
      />
    </div>
  );
};

