
export type Category = 'Điện tử' | 'Thời trang' | 'Thực phẩm' | 'Khác';


export const CategoryValues = {
  DIEN_TU: 'Điện tử',
  THOI_TRANG: 'Thời trang',
  THUC_PHAM: 'Thực phẩm',
  KHAC: 'Khác',
} as const; 

export interface Product {
  id: string;
  ten: string;
  danhMuc: Category; 
  gia: number;
  soLuong: number;
  moTa: string;
}