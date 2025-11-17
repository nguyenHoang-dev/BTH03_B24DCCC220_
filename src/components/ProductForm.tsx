import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import { type Product } from '../types/index';
import { type Category, CategoryValues } from '../types/index';
import { v4 as uuidv4 } from 'uuid';


const CATEGORY_VALUES_ARRAY = Object.values(CategoryValues);

interface ProductFormProps {
  productToEdit?: Product;
}

interface FormErrors {
  ten?: string;
  gia?: string;
  soLuong?: string;
  danhMuc?: string;
}

const initialFormState: Omit<Product, 'id'> = {
  ten: '',
  danhMuc: CategoryValues.KHAC, 
  gia: 0,
  soLuong: 0,
  moTa: '',
};

const ProductForm: React.FC<ProductFormProps> = ({ productToEdit }) => {
  const [formData, setFormData] = useState<Omit<Product, 'id'>>(initialFormState);
  const [errors, setErrors] = useState<FormErrors>({});

  const { dispatch } = useContext(ProductContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (productToEdit) {
      setFormData({
        ten: productToEdit.ten,
        danhMuc: productToEdit.danhMuc,
        gia: productToEdit.gia,
        soLuong: productToEdit.soLuong,
        moTa: productToEdit.moTa,
      });
    } else {
      setFormData(initialFormState);
    }
  }, [productToEdit]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    let processedValue: string | number = value;
    if (type === 'number') {
      if (value === '') {
        processedValue = 0;
      } else if (name === 'soLuong') {
        processedValue = parseInt(value, 10);
      } else {
        processedValue = parseFloat(value);
      }
    }

    setFormData((prev) => ({
      ...prev,
      [name]: processedValue,
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (formData.ten.length < 3) {
      newErrors.ten = 'Tên sản phẩm phải có ít nhất 3 ký tự';
    }
    if (formData.gia <= 0) {
      newErrors.gia = 'Giá phải là số dương';
    }
    if (formData.soLuong <= 0 || !Number.isInteger(formData.soLuong)) {
      newErrors.soLuong = 'Số lượng phải là số nguyên dương';
    }
    if (!formData.danhMuc) {
      newErrors.danhMuc = 'Vui lòng chọn danh mục';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    if (productToEdit) {
      dispatch({
        type: 'UPDATE_PRODUCT',
        payload: { ...productToEdit, ...formData },
      });
    } else {
      dispatch({
        type: 'ADD_PRODUCT',
        payload: { id: uuidv4(), ...formData },
      });
    }

    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Tên sản phẩm:</label>
        <input type="text" name="ten" value={formData.ten} onChange={handleChange} />
        {errors.ten && <span style={{ color: 'red' }}>{errors.ten}</span>}
      </div>
      <div>
        <label>Danh mục:</label>
        <select name="danhMuc" value={formData.danhMuc} onChange={handleChange}>
          {CATEGORY_VALUES_ARRAY.map((categoryValue: Category) => (
            <option key={categoryValue} value={categoryValue}>{categoryValue}</option>
          ))}
        </select>
        {errors.danhMuc && <span style={{ color: 'red' }}>{errors.danhMuc}</span>}
      </div>
      <div>
        <label>Giá:</label>
        <input type="number" name="gia" value={formData.gia} onChange={handleChange} />
        {errors.gia && <span style={{ color: 'red' }}>{errors.gia}</span>}
      </div>
      <div>
        <label>Số lượng:</label>
        <input type="number" name="soLuong" value={formData.soLuong} onChange={handleChange} />
        {errors.soLuong && <span style={{ color: 'red' }}>{errors.soLuong}</span>}
      </div>
      <div>
        <label>Mô tả:</label>
        <textarea name="moTa" value={formData.moTa} onChange={handleChange} />
      </div>
      <button type="submit">{productToEdit ? 'Cập nhật' : 'Thêm mới'}</button>
    </form>
  );
};

export default ProductForm;