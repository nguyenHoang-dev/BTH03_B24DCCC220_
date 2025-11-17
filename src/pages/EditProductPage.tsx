import { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import ProductForm from '../components/ProductForm';

const EditProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const { state } = useContext(ProductContext);
  
  const productToEdit = state.products.find((p) => p.id === id);

  if (!productToEdit) {
    return <div>Không tìm thấy sản phẩm!</div>;
  }

  return (
    <div>
      <h2>Chỉnh sửa sản phẩm</h2>
      <ProductForm productToEdit={productToEdit} />
    </div>
  );
};
export default EditProductPage;