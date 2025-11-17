
import { Routes, Route } from 'react-router-dom';
import  HomePage  from './pages/HomePage';
import AddProductPage from './pages/AddproductPage';
import EditProductPage from './pages/EditProductPage';
import './style.css';




function App() {
  return (
    <>
      <div className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/add" element={<AddProductPage />} />
          <Route path="/edit/:id" element={<EditProductPage />} />
        </Routes>
      </div>
    </>
  );
}
export default App;