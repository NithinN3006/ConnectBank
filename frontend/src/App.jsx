import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Accounts from './pages/Accounts';
import Payments from './pages/Payments';
import Collections from './pages/Collections';
import Accounting from './pages/Accounting';
import GstTax from './pages/GstTax';
import Invoicing from './pages/Invoicing';
import Lending from './pages/Lending';
import TradeSupplyChain from './pages/TradeSupplyChain';
import Payroll from './pages/Payroll';
import Insurance from './pages/Insurance';
import Marketplace from './pages/Marketplace';
import Reports from './pages/Reports';
import Compliance from './pages/Compliance';
import Settings from './pages/Settings';

const App = () => {
    return (
        <Router>
            <DashboardLayout>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/accounts" element={<Accounts />} />
                    <Route path="/payments" element={<Payments />} />
                    <Route path="/collections" element={<Collections />} />
                    <Route path="/accounting" element={<Accounting />} />
                    <Route path="/gst-tax" element={<GstTax />} />
                    <Route path="/invoicing" element={<Invoicing />} />
                    <Route path="/lending" element={<Lending />} />
                    <Route path="/trade-supply-chain" element={<TradeSupplyChain />} />
                    <Route path="/payroll" element={<Payroll />} />
                    <Route path="/insurance" element={<Insurance />} />
                    <Route path="/marketplace" element={<Marketplace />} />
                    <Route path="/reports" element={<Reports />} />
                    <Route path="/compliance" element={<Compliance />} />
                    <Route path="/settings" element={<Settings />} />
                    
                    {/* Map sub-routes back to main routes for static demo purposes */}
                    <Route path="/payments/new" element={<Navigate to="/payments" />} />
                    <Route path="/collections/new" element={<Navigate to="/collections" />} />
                    <Route path="/invoicing/new" element={<Navigate to="/invoicing" />} />
                    
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </DashboardLayout>
        </Router>
    );
};

export default App;
