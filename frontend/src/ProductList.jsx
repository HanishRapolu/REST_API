import React from 'react';

const ProductList = ({ products, isAdmin, onEdit, onDelete }) => {
  if (products.length === 0) {
    return <div className="empty-state">No products found. Add your first product!</div>;
  }

  return (
    <div className="product-list">
      <h3>Products ({products.length})</h3>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product._id} className="product-card">
            <div className="product-header">
              <h4>{product.name}</h4>
              <span className="product-price">${product.price.toFixed(2)}</span>
            </div>
            <p className="product-description">{product.description || 'No description'}</p>
            <div className="product-meta">
              <span className="badge">{product.category}</span>
              <span className={`stock ${product.stock < 5 ? 'low' : ''}`}>
                Stock: {product.stock}
              </span>
            </div>
            {product.createdBy && (
              <p className="product-author">By: {product.createdBy.name}</p>
            )}
            <div className="product-actions">
              {isAdmin && (
                <>
                  <button onClick={() => onEdit(product)} className="btn btn-sm btn-warning">
                    Edit
                  </button>
                  <button onClick={() => onDelete(product._id)} className="btn btn-sm btn-danger">
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
