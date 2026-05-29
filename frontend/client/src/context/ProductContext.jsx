import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react';

import api from '../services/api';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await api.get('/products');

      setProducts(response.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const createProduct = async productData => {
    const response = await api.post('/products', productData);

    setProducts(prev => [response.data.data, ...prev]);
  };

  const deleteProduct = async id => {
    await api.delete(`/products/${id}`);

    setProducts(prev => prev.filter(item => item._id !== id));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        fetchProducts,
        createProduct,
        deleteProduct
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);