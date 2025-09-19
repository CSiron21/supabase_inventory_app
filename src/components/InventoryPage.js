import React, { useState } from 'react';
import './InventoryPage.css';

const InventoryPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const products = [
    {
      id: 1,
      name: 'Microinverter',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop',
      stockStatus: 'High',
      unitsAvailable: 246,
      unitsSold: 38,
      statusColor: 'high'
    },
    {
      id: 2,
      name: 'DC Wiring Kit',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop',
      stockStatus: 'High',
      unitsAvailable: 234,
      unitsSold: 6,
      statusColor: 'high'
    },
    {
      id: 3,
      name: 'Solar Charge Controller',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop',
      stockStatus: 'High',
      unitsAvailable: 227,
      unitsSold: 1,
      statusColor: 'high'
    },
    {
      id: 4,
      name: 'Battery Storage Unit 5kWh',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop',
      stockStatus: 'Normal',
      unitsAvailable: 99,
      unitsSold: 1,
      statusColor: 'normal'
    },
    {
      id: 5,
      name: 'Polycrystalline Solar Panel 300W',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop',
      stockStatus: 'Normal',
      unitsAvailable: 97,
      unitsSold: 18,
      statusColor: 'normal'
    },
    {
      id: 6,
      name: 'Solar Mounting Rack Kit',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop',
      stockStatus: 'Normal',
      unitsAvailable: 64,
      unitsSold: 30,
      statusColor: 'normal'
    },
    {
      id: 7,
      name: 'Monocrystalline Solar Panel 400W',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop',
      stockStatus: 'Low',
      unitsAvailable: -1,
      unitsSold: 45,
      statusColor: 'low'
    }
  ];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="inventory-page">
      <div className="banner-section">
        <img 
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=300&fit=crop" 
          alt="Warehouse facility"
          className="banner-image"
        />
      </div>
      
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title">Inventory</h1>
          <div className="header-actions">
            <div className="search-container">
              <span className="search-icon">🔍</span>
              <input 
                type="text" 
                placeholder="Q Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            <button className="add-product-btn">Add Product</button>
          </div>
        </div>

        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="product-image"
                />
                <div className={`stock-status ${product.statusColor}`}>
                  {product.stockStatus}
                </div>
              </div>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <div className="stock-details">
                  <p>Units Available: <span>{product.unitsAvailable}</span></p>
                  <p>Units Sold: <span>{product.unitsSold}</span></p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InventoryPage;
