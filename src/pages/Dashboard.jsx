import React from 'react';
import Header from '../components/Header';
import { TrendingUp, TrendingDown, DollarSign, Package, ShoppingBag } from 'lucide-react';

const Dashboard = () => {
    const stats = [
        { title: 'Total Revenue', value: '54,239 Frw', change: "", icon: <DollarSign size={24} color="#10b981" />, color: 'rgba(16, 185, 129, 0.1)' },
        { title: 'Total Products', value: '1,234', change: '', icon: <Package size={24} color="#6366f1" />, color: 'rgba(99, 102, 241, 0.1)' },
        { title: 'New Orders', value: '456', change: '', icon: <ShoppingBag size={24} color="#f59e0b" />, color: 'rgba(245, 158, 11, 0.1)' },
    ];

    const recentProducts = [
        { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: '129,999', status: 'Active', stock: 45 },
        { id: 2, name: 'Smart Watch Series 7', category: 'Wearables', price: '399,000', status: 'Low Stock', stock: 12 },
        { id: 3, name: 'Mechanical Keyboard', category: 'Accessories', price: '89,500', status: 'Active', stock: 120 },
        { id: 4, name: 'Gaming Mouse', category: 'Accessories', price: '49,990', status: 'Out of Stock', stock: 0 },
        { id: 5, name: '4K Monitor', category: 'Electronics', price: '299,999', status: 'Active', stock: 25 },
    ];

    return (
        <div className="animate-fade-in">
            <Header title="Dashboard Overview" />

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                {stats.map((stat, index) => (
                    <div key={index} className="card glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                            <div style={{
                                padding: '0.75rem',
                                borderRadius: '12px',
                                background: stat.color
                            }}>
                                {stat.icon}
                            </div>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.25rem',
                                fontSize: '0.875rem',
                                color: stat.trend === 'up' ? 'var(--success)' : 'var(--danger)',
                                background: stat.trend === 'up' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                padding: '0.25rem 0.5rem',
                                borderRadius: '20px'
                            }}>
                                {stat.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                                {stat.change}
                            </div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{stat.title}</div>
                            <div style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{stat.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Activity Section */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                <div className="card glass-panel">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3>Recent Products</h3>
                        <button className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}>View All</button>
                    </div>

                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Product Name</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Status</th>
                                    <th>Stock</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentProducts.map(product => (
                                    <tr key={product.id}>
                                        <td>
                                            <div style={{ fontWeight: 600 }}>{product.name}</div>
                                        </td>
                                        <td style={{ color: 'var(--text-secondary)' }}>{product.category}</td>
                                        <td style={{ fontWeight: 500 }}>Frw {product.price}</td>
                                        <td>
                                            <span className={`status-badge ${product.status === 'Active' ? 'status-active' :
                                                product.status === 'Low Stock' ? 'status-low' : 'status-draft'
                                                }`}>
                                                {product.status}
                                            </span>
                                        </td>
                                        <td>{product.stock}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="card glass-panel" style={{ backgroundImage: 'linear-gradient(135deg, #ffffff 0%, #eff6ff 100%)' }}>
                    <h3>Performance</h3>
                    <div style={{ marginTop: '1rem', height: '200px', display: 'flex', alignItems: 'flex-end', gap: '10px', justifyContent: 'space-between' }}>
                        {/* Mock Chart Bars */}
                        {[40, 70, 50, 90, 60, 80, 50].map((h, i) => (
                            <div key={i} style={{
                                width: '100%',
                                height: `${h}%`,
                                background: 'var(--accent-primary)',
                                borderRadius: '4px',
                                opacity: 0.7 + (i * 0.05)
                            }}></div>
                        ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', color: 'var(--text-secondary)', fontSize: '0.75rem' }}>
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
