import React, { useState } from 'react';
import Sidebar from './Sidebar';
import DashboardPage from './DashboardPage';
import InventoryPage from './InventoryPage';
import SalesOrdersPage from './SalesOrdersPage';
import PurchaseOrdersPage from './PurchaseOrdersPage';
import SuppliersPage from './SuppliersPage';
import './Dashboard.css';

const Dashboard = ({ setIsAuthenticated }) => {
  const [activeTab, setActiveTab] = useState('inventory');

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage />;
      case 'inventory':
        return <InventoryPage />;
      case 'sales-orders':
        return <SalesOrdersPage />;
      case 'purchase-orders':
        return <PurchaseOrdersPage />;
      case 'suppliers':
        return <SuppliersPage />;
      default:
        return <InventoryPage />;
    }
  };

  return (
    <div className="dashboard">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
      {renderContent()}
    </div>
  );
};

export default Dashboard;
