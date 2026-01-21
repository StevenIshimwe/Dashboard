import React, { useState } from 'react';
import Header from '../components/Header';
import { Plus, Edit2, Trash2, Filter, Download } from 'lucide-react';

const Products = () => {
    const [products] = useState([
        { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 129999, status: 'Active', stock: 45, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80' },
        { id: 2, name: 'Smart Watch Series 7', category: 'Wearables', price: 399000, status: 'Low Stock', stock: 12, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&q=80' },
        { id: 3, name: 'Mechanical Keyboard', category: 'Accessories', price: 89500, status: 'Active', stock: 120, image: 'https://images.unsplash.com/photo-1587829741301-dc798b91a05e?w=100&q=80' },
        { id: 4, name: 'Gaming Mouse', category: 'Accessories', price: 49990, status: 'Out of Stock', stock: 0, image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=100&q=80' },
        { id: 5, name: '4K Monitor', category: 'Electronics', price: 299999, status: 'Active', stock: 25, image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=100&q=80' },
        { id: 6, name: 'Laptop Pro', category: 'Computing', price: 1299999, status: 'Active', stock: 15, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100&q=80' },
    ]);

    return (
        <div className="animate-fade-in">
            <Header title="Product Management" />

            <div className="card glass-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button className="btn" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}>
                            <Filter size={18} /> Filter
                        </button>
                        <button className="btn" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}>
                            <Download size={18} /> Export
                        </button>
                    </div>

                    <button className="btn btn-primary">
                        <Plus size={18} /> Add New Product
                    </button>
                </div>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th style={{ width: '50px' }}>Image</th>
                                <th>Product Name</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Status</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(product => (
                                <tr key={product.id}>
                                    <td>
                                        <div style={{ width: '40px', height: '40px', borderRadius: '8px', overflow: 'hidden', background: '#333' }}>
                                            <img src={product.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        </div>
                                    </td>
                                    <td>
                                        <div style={{ fontWeight: 600 }}>{product.name}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>ID: #{product.id}</div>
                                    </td>
                                    <td style={{ color: 'var(--text-secondary)' }}>{product.category}</td>
                                    <td style={{ fontWeight: 500 }}>Frw {product.price.toLocaleString()}</td>
                                    <td>
                                        {product.stock} units
                                    </td>
                                    <td>
                                        <span className={`status-badge ${product.status === 'Active' ? 'status-active' :
                                            product.status === 'Low Stock' ? 'status-low' : 'status-draft'
                                            }`}>
                                            {product.status}
                                        </span>
                                    </td>
                                    <td style={{ textAlign: 'right' }}>
                                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                                            <button className="btn" style={{ padding: '0.4rem', background: 'transparent', color: 'var(--text-secondary)' }}>
                                                <Edit2 size={16} />
                                            </button>
                                            <button className="btn" style={{ padding: '0.4rem', background: 'transparent', color: 'var(--danger)' }}>
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Mockup */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    <div>Showing 1 to 6 of 6 entries</div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn" style={{ padding: '0.4rem 0.8rem', background: 'var(--bg-tertiary)' }}>Previous</button>
                        <button className="btn btn-primary" style={{ padding: '0.4rem 0.8rem' }}>1</button>
                        <button className="btn" style={{ padding: '0.4rem 0.8rem', background: 'var(--bg-tertiary)' }}>Next</button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Products;
