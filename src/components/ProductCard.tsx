import type { Product } from '../types/index';
import { Link } from 'react-router-dom';

interface Props {
  product: Product;
  onDelete: (id: string) => void;
}

const ProductCard = ({ product, onDelete }: Props) => {
  return (
    <div className="card">
      <h3>{product.ten}</h3>
      <p>Danh mục: {product.danhMuc}</p>
      <p>Giá: {product.gia.toLocaleString()} VNĐ</p>
      <p>Số lượng: {product.soLuong}</p>
      <Link to={`/products/${product.id}`}>Chi tiết</Link> | 
      <Link to={`/edit/${product.id}`}>Chỉnh sửa</Link> | 
      <button onClick={() => onDelete(product.id)}>Xóa</button>
    </div>
  );
};
export default ProductCard;