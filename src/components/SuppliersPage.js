import React, { useState } from 'react';
import './SuppliersPage.css';

const SuppliersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const suppliers = [
    {
      id: 1,
      name: 'BrightSky Electronics',
      contactPerson: 'Natalie Chen',
      email: 'natalie@brightskyelectronics.com',
      purchaseOrders: '10 / 13',
      logo: '☀️'
    },
    {
      id: 2,
      name: 'SunMount Systems',
      contactPerson: 'Ryan Tucker',
      email: 'ryan@sunmountsystems.com',
      purchaseOrders: '1',
      logo: '🔆'
    },
    {
      id: 3,
      name: 'SolarTech Supplies Inc.',
      contactPerson: 'Emily Roberts',
      email: 'emily@solartechsupplies.com',
      purchaseOrders: '8',
      logo: '☀️'
    },
    {
      id: 4,
      name: 'EcoPower Components',
      contactPerson: 'Jessica Lee',
      email: 'jessica@ecopowerco.com',
      purchaseOrders: '12',
      logo: '🌱'
    },
    {
      id: 5,
      name: 'GreenVolt Distributors',
      contactPerson: 'Carlos Mendez',
      email: 'carlos@greenvoltdist.com',
      purchaseOrders: '11',
      logo: '⚡'
    }
  ];

  const filteredSuppliers = suppliers.filter(supplier =>
    supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    supplier.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
    supplier.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="suppliers-page">
      <div className="suppliers-header">
        <h1>Suppliers</h1>
      </div>
      
      <div className="suppliers-controls">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>
        <button className="add-supplier-btn">Add supplier</button>
      </div>
      
      <div className="suppliers-grid">
        {filteredSuppliers.map(supplier => (
          <div key={supplier.id} className="supplier-card">
            <div className="supplier-logo">
              <div className={`logo-icon logo-${supplier.id}`}>{supplier.logo}</div>
            </div>
            <div className="supplier-info">
              <h3 className="supplier-name">{supplier.name}</h3>
              <p className="supplier-contact">{supplier.contactPerson}</p>
              <div className="supplier-email">
                <span className="email-icon">✉️</span>
                <span>{supplier.email}</span>
              </div>
              <div className="supplier-orders">
                <p>Purchase orders</p>
                <p className="order-count">{supplier.purchaseOrders}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuppliersPage;