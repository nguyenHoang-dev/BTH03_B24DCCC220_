import { useContext, useState, useMemo } from 'react';
import { ProductContext } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import { SearchBar } from '../components/SearchBar';
import { Filter } from '../components/Filter';
import { Pagination } from '../components/Pagination';

import type { Category } from '../types/index';
import { Link } from 'react-router-dom';

const ITEMS_PER_PAGE = 6;

const HomePage = () => {
  const { state } = useContext(ProductContext);

  // Local state cho các bộ lọc và trang
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: Infinity });
  const [currentPage, setCurrentPage] = useState(1);

  // Tối ưu hiệu năng bằng useMemo 
  // Chỉ tính toán lại danh sách khi state.products hoặc các bộ lọc thay đổi
  const filteredProducts = useMemo(() => {
    let products = state.products;

    // 1. Lọc theo tìm kiếm
    if (searchTerm) {
      products = products.filter((p) =>
        p.ten.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 2. Lọc theo danh mục
    if (selectedCategory !== 'all') {
      products = products.filter((p) => p.danhMuc === selectedCategory);
    }

    // 3. Lọc theo giá
    products = products.filter(
      (p) => p.gia >= priceRange.min && p.gia <= priceRange.max
    );

    return products;
  }, [state.products, searchTerm, selectedCategory, priceRange]);

  // Logic phân trang
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const { dispatch } = useContext(ProductContext);
  const handleDelete = (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      dispatch({ type: 'DELETE_PRODUCT', payload: id });
    }
  };

  return (
    <div>
      <h2>Quản lý sản phẩm</h2>
      <Link to="/add">Thêm sản phẩm mới</Link>
      
      <SearchBar onSearch={setSearchTerm} />
      <Filter 
        onFilterCategory={setSelectedCategory} 
        onFilterPrice={setPriceRange} 
      />

      <div className="product-list">
        {paginatedProducts.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onDelete={handleDelete} 
          />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
      <p>Hiển thị {paginatedProducts.length} trên tổng số {filteredProducts.length} sản phẩm.</p>
    </div>
  );
};

export default HomePage;