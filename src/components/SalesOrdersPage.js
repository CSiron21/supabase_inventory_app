import React, { useState } from 'react';
import './SalesOrdersPage.css';

const SalesOrdersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('Confirmed');

  const orders = [
    {
      id: 77,
      customerEmail: 'jerry@gmail.com',
      status: 'Confirmed',
      orderItems: 'Polycrystalline Solar Panel 300W',
      orderDate: '09/10/2024, 22:11',
      itemIds: '85'
    },
    {
      id: 14,
      customerEmail: 'jamal@example.com',
      status: 'Confirmed',
      orderItems: 'Microinverter',
      orderDate: '25/06/2024, 17:29',
      itemIds: '84'
    },
    {
      id: 12,
      customerEmail: 'marie@example.com',
      status: 'New',
      orderItems: 'Microinverter +5',
      orderDate: '21/06/2024, 08:29',
      itemIds: '15 16 17 80 81 82'
    },
    {
      id: 10,
      customerEmail: 'kabir@example.com',
      status: 'Shipped',
      orderItems: 'Solar Charge Controller',
      orderDate: '21/06/2024, 08:23',
      itemIds: '13'
    }
  ];

  const statusFilters = ['New', 'Confirmed', 'Shipped', 'Delivered'];

  const filteredOrders = orders.filter(order =>
    order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (activeFilter === 'All' || order.status === activeFilter)
  );

  return (
    <div className="sales-orders-page">
      <div className="banner-section">
        <img 
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=300&fit=crop" 
          alt="Logistics facility"
          className="banner-image"
        />
      </div>
      
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title">Sales orders</h1>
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
            <button className="create-order-btn">Create order</button>
          </div>
        </div>

        <div className="status-filters">
          {statusFilters.map(status => (
            <button
              key={status}
              className={`filter-btn ${activeFilter === status ? 'active' : ''}`}
              onClick={() => setActiveFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="orders-list">
          {filteredOrders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <h3 className="customer-email">{order.customerEmail}</h3>
                <div className={`order-status ${order.status.toLowerCase()}`}>
                  {order.status}
                </div>
              </div>
              
              <div className="order-details">
                <div className="detail-column">
                  <span className="detail-label">Order #</span>
                  <span className="detail-value">{order.id}</span>
                </div>
                <div className="detail-column">
                  <span className="detail-label">Order item IDs</span>
                  <span className="detail-value">{order.itemIds}</span>
                </div>
                <div className="detail-column">
                  <span className="detail-label">Order items</span>
                  <span className="detail-value">{order.orderItems}</span>
                </div>
                <div className="detail-column">
                  <span className="detail-label">Order date</span>
                  <span className="detail-value">{order.orderDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SalesOrdersPage;
