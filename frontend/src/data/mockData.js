export const MOCK_DATA = {
    user: {
        name: "Nithin N",
        company: "Sunrise Traders Pvt. Ltd.",
        gstin: "27AABCS1234D1Z6",
        type: "SME"
    },
    dashboardSummary: {
        totalBalance: 24575000.50,
        numberOfAccounts: 4,
        todaysCollections: 1875000,
        collectionComparison: "12.5% vs yesterday",
        todaysPayments: 785000,
        paymentComparison: "8.3% vs yesterday",
        workingCapitalLimit: 50000000,
        workingCapitalUtilized: 18400000
    },
    cashFlow: {
        period: "May 2024",
        inflow: 14260000,
        outflow: 9540000,
        data: [
            { date: '1 May', inflow: 3000000, outflow: 2000000 },
            { date: '8 May', inflow: 2500000, outflow: 2200000 },
            { date: '15 May', inflow: 4000000, outflow: 2800000 },
            { date: '22 May', inflow: 2800000, outflow: 1500000 },
            { date: '29 May', inflow: 1960000, outflow: 1040000 }
        ]
    },
    accounts: [
        { id: 1, accountName: 'ConnectBank Current A/c', maskedAccountNumber: '... 1234', balance: 12540000.00, bank: 'ConnectBank' },
        { id: 2, accountName: 'ConnectBank OD A/c', maskedAccountNumber: '... 5678', balance: -18400000.00, bank: 'ConnectBank' },
        { id: 3, accountName: 'ConnectBank Cash Credit', maskedAccountNumber: '... 9012', balance: 32600000.00, bank: 'ConnectBank' },
        { id: 4, accountName: 'HDFC Bank A/c', maskedAccountNumber: '... 3456', balance: 4515000.50, bank: 'HDFC' },
        { id: 5, accountName: 'ICICI Bank A/c', maskedAccountNumber: '... 7890', balance: 6000000.00, bank: 'ICICI' },
        { id: 6, accountName: 'Axis Bank A/c', maskedAccountNumber: '... 2468', balance: 3000000.00, bank: 'Axis' },
    ],
    receivables: [
        { name: 'ABC Enterprises', value: 1250000 },
        { name: 'Global Supplies', value: 930000 },
        { name: 'Sharma Traders', value: 770000 },
        { name: 'Delta Corp', value: 530000 },
        { name: 'Others', value: 400000 }
    ],
    payables: [
        { name: 'Steel India Ltd', value: 780000 },
        { name: 'Global Supplies', value: 625000 },
        { name: 'Machine Tools Inc', value: 560000 },
        { name: 'Transport Co.', value: 320000 },
        { name: 'Others', value: 300000 }
    ],
    health: {
        score: 78,
        status: "Good",
        message: "Great! Your business is financially healthy."
    },
    notifications: [
        { id: 1, message: "GST Return for Apr 2024 is due in 5 days", subtext: "Due Date: 20 May 2024", severity: "HIGH", read: false, timestamp: new Date(Date.now() - 3600000).toISOString() },
        { id: 2, message: "2 Invoices overdue", subtext: "Total Amount: ₹4,75,000", severity: "WARNING", read: false, timestamp: new Date(Date.now() - 7200000).toISOString() },
        { id: 3, message: "Payment of ₹2,50,000 received from ABC Enterprises", subtext: "", severity: "SUCCESS", read: false, timestamp: new Date(Date.now() - 86400000).toISOString() },
        { id: 4, message: "Your working capital limit utilization is 36.8%", subtext: "", severity: "INFO", read: true, timestamp: new Date(Date.now() - 172800000).toISOString() }
    ],
    aiInsight: [
        { id: 1, text: "Your collections have improved by 12.5% this month. Keep it up!", color: "blue" },
        { id: 2, text: "You can save up to ₹1,20,000 in taxes by optimizing your expenses.", color: "green" },
        { id: 3, text: "Your business is eligible for higher credit limit. Check now.", color: "purple" }
    ],
    // Adding dummy data for other pages to ensure they have content
    payments: [
        { id: 1, vendor: { name: 'Tech Solutions Ltd' }, description: 'Software License', account: { accountName: 'ConnectBank Current A/c' }, amount: 45000, paymentDate: '2024-05-18', status: 'COMPLETED' },
        { id: 2, vendor: { name: 'Global Logistics' }, description: 'Freight Charges', account: { accountName: 'ConnectBank OD A/c' }, amount: 125000, paymentDate: '2024-05-19', status: 'PENDING' },
        { id: 3, vendor: { name: 'Office Supplies Co.' }, description: 'Stationery', account: { accountName: 'HDFC Bank A/c' }, amount: 12500, paymentDate: '2024-05-15', status: 'COMPLETED' }
    ],
    collections: [
        { id: 1, customer: { name: 'ABC Enterprises' }, description: 'Invoice #INV-2024-001', amount: 250000, collectionDate: '2024-05-18', status: 'COMPLETED' },
        { id: 2, customer: { name: 'Sharma Traders' }, description: 'Invoice #INV-2024-002', amount: 75000, collectionDate: '2024-05-20', status: 'PENDING' }
    ],
    invoices: [
        { id: 1, invoiceNumber: 'INV-2024-001', customerName: 'ABC Enterprises', amount: 250000, date: '2024-05-01', dueDate: '2024-05-15', status: 'PAID' },
        { id: 2, invoiceNumber: 'INV-2024-002', customerName: 'Sharma Traders', amount: 75000, date: '2024-05-05', dueDate: '2024-05-20', status: 'SENT' },
        { id: 3, invoiceNumber: 'INV-2024-003', customerName: 'Delta Corp', amount: 530000, date: '2024-05-10', dueDate: '2024-05-25', status: 'DRAFT' }
    ],
    accounting: [
        { id: 1, type: 'Journal Entry', description: 'Depreciation of IT Equipment', amount: 15000, date: '2024-05-01', status: 'POSTED' },
        { id: 2, type: 'Reconciliation', description: 'HDFC Bank Reconciliation', amount: 0, date: '2024-05-15', status: 'PENDING' }
    ]
};
