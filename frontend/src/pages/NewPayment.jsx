import React, { useState, useEffect } from 'react';
import { paymentService } from '../services/paymentService';
import { accountService } from '../services/accountService';
import { vendorService } from '../services/peopleService';
import { useNavigate } from 'react-router-dom';

const NewPayment = () => {
    const [accounts, setAccounts] = useState([]);
    const [vendors, setVendors] = useState([]);
    const [formData, setFormData] = useState({
        accountId: '',
        vendorId: '',
        amount: '',
        description: '',
        paymentDate: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [accRes, vendRes] = await Promise.all([
                    accountService.getAccounts(),
                    vendorService.getVendors()
                ]);
                setAccounts(accRes.data);
                setVendors(vendRes.data);
                if (accRes.data.length > 0) {
                    setFormData(prev => ({ ...prev, accountId: accRes.data[0].id }));
                }
                if (vendRes.data.length > 0) {
                    setFormData(prev => ({ ...prev, vendorId: vendRes.data[0].id }));
                }
            } catch (err) {
                console.error(err);
                setError('Failed to load form data');
            }
        };
        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            await paymentService.createPayment({
                ...formData,
                amount: parseFloat(formData.amount)
            });
            navigate('/');
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Payment failed');
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">New Payment</h1>
            <div className="bg-white p-6 rounded shadow">
                {error && <div className="bg-red-100 text-red-600 p-3 rounded mb-4">{error}</div>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">From Account</label>
                        <select
                            className="mt-1 block w-full p-2 border rounded"
                            value={formData.accountId}
                            onChange={(e) => setFormData({ ...formData, accountId: e.target.value })}
                            required
                        >
                            {accounts.length === 0 ? (
                                <option value="" disabled>No accounts available</option>
                            ) : (
                                accounts.map(a => (
                                    <option key={a.id} value={a.id}>{a.accountName} - {a.maskedAccountNumber}</option>
                                ))
                            )}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">To Vendor</label>
                        <select
                            className="mt-1 block w-full p-2 border rounded"
                            value={formData.vendorId}
                            onChange={(e) => setFormData({ ...formData, vendorId: e.target.value })}
                            required
                        >
                            {vendors.length === 0 ? (
                                <option value="" disabled>No vendors available</option>
                            ) : (
                                vendors.map(v => (
                                    <option key={v.id} value={v.id}>{v.name} ({v.companyName})</option>
                                ))
                            )}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Amount (₹)</label>
                        <input
                            type="number"
                            className="mt-1 block w-full p-2 border rounded"
                            value={formData.amount}
                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                            required
                            min="1"
                            step="0.01"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <input
                            type="text"
                            className="mt-1 block w-full p-2 border rounded"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Payment Date</label>
                        <input
                            type="date"
                            className="mt-1 block w-full p-2 border rounded"
                            value={formData.paymentDate}
                            onChange={(e) => setFormData({ ...formData, paymentDate: e.target.value })}
                            required
                        />
                    </div>
                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                        >
                            {loading ? 'Processing...' : 'Submit Payment'}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/')}
                            className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NewPayment;
