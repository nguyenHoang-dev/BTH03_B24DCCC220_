import React, { createContext, useReducer } from 'react';
import { type Product, CategoryValues } from '../types';
import { productReducer } from './ProductReducer';
import type { ProductState, Action } from './ProductReducer';
import type { ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid'; 


export const initialProducts: Product[] = [
  { id: uuidv4(), ten: 'iPhone X Pro', danhMuc: CategoryValues.DIEN_TU, gia: 20000000, soLuong: 40, moTa: '...' },

  { id: uuidv4(), ten: 'Ban Than', danhMuc: CategoryValues.DIEN_TU, gia: 2000000000, soLuong: 2, moTa: '...' },

  { id: uuidv4(), ten: 'Tivi', danhMuc: CategoryValues.DIEN_TU, gia: 25000000, soLuong: 7, moTa: '...' },

  { id: uuidv4(), ten: 'Meo Beo', danhMuc: CategoryValues.DIEN_TU, gia: 2500000, soLuong: 20, moTa: '...' },
];


const initialState: ProductState = {
  products: initialProducts,
};


export const ProductContext = createContext<{
  state: ProductState;
  dispatch: React.Dispatch<Action>;
}>({
  state: initialState,
  dispatch: () => null,
});


export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};