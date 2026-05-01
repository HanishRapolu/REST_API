import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { api } from './api';
import ProductForm from './ProductForm';
import ProductList from './ProductList';

const Dashboard = () => {
  const { user, logout, isAdmin } = useAuth();
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [page, setPage] = useState(1);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await api.products.getAll({ page, limit: 10 });
      setProducts(res.data.products);
      setPagination(res.data.pagination);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page]);

  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError('');
        setSuccess('');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  const handleCreate = async (productData) => {
    try {
      await api.products.create(productData);
      setSuccess('Product created successfully');
      setShowForm(false);
      fetchProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdate = async (productData) => {
    try {
      await api.products.update(editingProduct._id, productData);
      setSuccess('Product updated successfully');
      setEditingProduct(null);
      fetchProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await api.products.delete(id);
      setSuccess('Product deleted successfully');
      fetchProducts();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome, {user.name} ({user.role})</p>
        </div>
        <button onClick={logout} className="btn btn-secondary">Logout</button>
      </header>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="dashboard-controls">
        <button onClick={() => { setShowForm(true); setEditingProduct(null); }} className="btn btn-primary">
          Add Product
        </button>
      </div>

      {showForm && (
        <ProductForm
          onSubmit={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}

      {editingProduct && (
        <ProductForm
          product={editingProduct}
          onSubmit={handleUpdate}
          onCancel={() => setEditingProduct(null)}
        />
      )}

      <ProductList
        products={products}
        isAdmin={isAdmin}
        onEdit={(product) => setEditingProduct(product)}
        onDelete={handleDelete}
      />

      {pagination.pages > 1 && (
        <div className="pagination">
          <button
            disabled={page <= 1}
            onClick={() => setPage(p => p - 1)}
            className="btn btn-secondary"
          >
            Previous
          </button>
          <span>Page {page} of {pagination.pages}</span>
          <button
            disabled={page >= pagination.pages}
            onClick={() => setPage(p => p + 1)}
            className="btn btn-secondary"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
