import React, { useState, useEffect } from 'react';
import { collectionService } from '../services/collectionService';
import { accountService } from '../services/accountService';
import { customerService } from '../services/peopleService';
import { useNavigate } from 'react-router-dom';

const CollectPayment = () => {
    const [accounts, setAccounts] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [formData, setFormData] = useState({
        accountId: '',
        customerId: '',
        amount: '',
        description: '',
        collectionDate: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [accRes, custRes] = await Promise.all([
                    accountService.getAccounts(),
                    customerService.getCustomers()
                ]);
                setAccounts(accRes.data);
                setCustomers(custRes.data);
                if (accRes.data.length > 0) {
                    setFormData(prev => ({ ...prev, accountId: accRes.data[0].id }));
                }
                if (custRes.data.length > 0) {
                    setFormData(prev => ({ ...prev, customerId: custRes.data[0].id }));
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
            await collectionService.createCollection({
                ...formData,
                amount: parseFloat(formData.amount)
            });
            navigate('/');
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Collection failed');
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Collect Payment</h1>
            <div className="bg-white p-6 rounded shadow">
                {error && <div className="bg-red-100 text-red-600 p-3 rounded mb-4">{error}</div>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">To Account</label>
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
                        <label className="block text-sm font-medium text-gray-700">From Customer</label>
                        <select
                            className="mt-1 block w-full p-2 border rounded"
                            value={formData.customerId}
                            onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
                            required
                        >
                            {customers.length === 0 ? (
                                <option value="" disabled>No customers available</option>
                            ) : (
                                customers.map(c => (
                                    <option key={c.id} value={c.id}>{c.name} ({c.companyName})</option>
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
                        <label className="block text-sm font-medium text-gray-700">Collection Date</label>
                        <input
                            type="date"
                            className="mt-1 block w-full p-2 border rounded"
                            value={formData.collectionDate}
                            onChange={(e) => setFormData({ ...formData, collectionDate: e.target.value })}
                            required
                        />
                    </div>
                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                        >
                            {loading ? 'Processing...' : 'Record Collection'}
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

export default CollectPayment;
