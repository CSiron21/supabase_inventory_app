import React, { useState } from 'react';
import './PurchaseOrdersPage.css';

const PurchaseOrdersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSupplier, setActiveSupplier] = useState('All');
  const [activeStatus, setActiveStatus] = useState('All');

  const orders = [
    {
      id: 1,
      supplier: 'SunMount Systems',
      cost: '$2,400',
      orderDate: '01/08/2024',
      status: 'Received',
      products: 'Solar Mounting Rack Kit +2',
      statusColor: 'received'
    },
    {
      id: 2,
      supplier: 'SolarTech Supplies Inc.',
      cost: '$44,110',
      orderDate: '30/06/2024',
      status: 'Sent',
      products: 'Solar Charge Controller +4',
      statusColor: 'sent'
    },
    {
      id: 3,
      supplier: 'BrightSky Electronics',
      cost: '$1,800',
      orderDate: '15/07/2024',
      status: 'Received',
      products: 'DC Wiring Kit +1',
      statusColor: 'received'
    },
    {
      id: 4,
      supplier: 'EcoPower Components',
      cost: '$3,200',
      orderDate: '22/07/2024',
      status: 'Received',
      products: '+3',
      statusColor: 'received'
    },
    {
      id: 5,
      supplier: 'GreenVolt Distributors',
      cost: '$5,600',
      orderDate: '08/08/2024',
      status: 'Draft',
      products: '+6',
      statusColor: 'draft'
    },
    {
      id: 6,
      supplier: 'BrightSky Electronics',
      cost: '$2,800',
      orderDate: '12/08/2024',
      status: 'Draft',
      products: '+4',
      statusColor: 'draft'
    }
  ];

  const suppliers = ['BrightSky Electronics', 'EcoPower Components', 'GreenVolt Distributors', 'SolarTech Supplies Inc.', 'SunMount Systems'];
  const statuses = ['Draft', 'Sent', 'Received'];

  const filteredOrders = orders.filter(order =>
    order.supplier.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (activeSupplier === 'All' || order.supplier === activeSupplier) &&
    (activeStatus === 'All' || order.status === activeStatus)
  );

  return (
    <div className="purchase-orders-page">
      <div className="banner-section">
        <img 
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=300&fit=crop" 
          alt="Shipping containers"
          className="banner-image"
        />
      </div>
      
      <div className="page-content">
        <div className="page-header">
          <h1 className="page-title">Purchase orders</h1>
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

        <div className="filters-section">
          <div className="supplier-filters">
            <h4>Suppliers:</h4>
            <div className="filter-tags">
              {suppliers.map(supplier => (
                <button
                  key={supplier}
                  className={`filter-tag ${activeSupplier === supplier ? 'active' : ''}`}
                  onClick={() => setActiveSupplier(supplier)}
                >
                  {supplier}
                </button>
              ))}
            </div>
          </div>
          
          <div className="status-filters">
            <h4>Status:</h4>
            <div className="filter-tags">
              {statuses.map(status => (
                <button
                  key={status}
                  className={`filter-tag ${activeStatus === status ? 'active' : ''}`}
                  onClick={() => setActiveStatus(status)}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="orders-grid">
          {filteredOrders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <h3 className="supplier-name">{order.supplier}</h3>
                <div className={`order-status ${order.statusColor}`}>
                  {order.status}
                </div>
              </div>
              
              <div className="order-info">
                <div className="cost">Cost: {order.cost}</div>
                <div className="order-date">Order made on: {order.orderDate}</div>
                <div className="products">Products: {order.products}</div>
              </div>
              
              {order.status === 'Draft' && (
                <button className="send-order-btn">Send order</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrdersPage;
