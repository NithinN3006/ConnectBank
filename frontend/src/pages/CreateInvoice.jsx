import React, { useState, useEffect } from 'react';
import { invoiceService } from '../services/invoiceService';
import { customerService } from '../services/peopleService';
import { useNavigate } from 'react-router-dom';

const CreateInvoice = () => {
    const [customers, setCustomers] = useState([]);
    const [formData, setFormData] = useState({
        invoiceNumber: '',
        customerId: '',
        amount: '',
        status: 'PENDING',
        issueDate: '',
        dueDate: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await customerService.getCustomers();
                setCustomers(res.data);
                if (res.data.length > 0) {
                    setFormData(prev => ({ ...prev, customerId: res.data[0].id }));
                }
                setFormData(prev => ({ ...prev, invoiceNumber: 'INV-' + Date.now().toString().slice(-6) }));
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
            await invoiceService.createInvoice({
                ...formData,
                amount: parseFloat(formData.amount),
                customer: { id: parseInt(formData.customerId) }
            });
            navigate('/');
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Failed to create invoice');
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Create Invoice</h1>
            <div className="bg-white p-6 rounded shadow">
                {error && <div className="bg-red-100 text-red-600 p-3 rounded mb-4">{error}</div>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Invoice Number</label>
                        <input
                            type="text"
                            className="mt-1 block w-full p-2 border rounded bg-gray-50"
                            value={formData.invoiceNumber}
                            readOnly
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Customer</label>
                        <select
                            className="mt-1 block w-full p-2 border rounded"
                            value={formData.customerId}
                            onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
                            required
                        >
                            {customers.map(c => (
                                <option key={c.id} value={c.id}>{c.name} ({c.companyName})</option>
                            ))}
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
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Issue Date</label>
                            <input
                                type="date"
                                className="mt-1 block w-full p-2 border rounded"
                                value={formData.issueDate}
                                onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Due Date</label>
                            <input
                                type="date"
                                className="mt-1 block w-full p-2 border rounded"
                                value={formData.dueDate}
                                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                                required
                            />
                        </div>
                    </div>
                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                        >
                            {loading ? 'Processing...' : 'Create Invoice'}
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

export default CreateInvoice;
