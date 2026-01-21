import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, LogOut, ShoppingCart } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/' },
        { icon: <Package size={20} />, label: 'Products', path: '/products' },
        { icon: <ShoppingCart size={20} />, label: 'Orders', path: '/orders' },
    ];

    return (
        <div className="sidebar glass-panel" style={{
            width: '260px',
            height: 'calc(100vh - 2rem)',
            margin: '1rem',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative'
        }}>
            <div style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'var(--accent-primary)',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 15px var(--accent-glow)'
                }}>
                    <Package color="white" size={24} />
                </div>
                <h1 style={{ fontSize: '1.25rem', fontWeight: '700', letterSpacing: '-0.5px' }}>Mutsinzi<span style={{ color: 'var(--accent-primary)' }}>Store</span></h1>
            </div>

            <nav style={{ flex: 1, padding: '0 1rem' }}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            isActive ? 'nav-item active' : 'nav-item'
                        }
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '1rem',
                            borderRadius: '10px',
                            marginBottom: '0.5rem',
                            color: isActive ? 'white' : 'var(--text-secondary)',
                            background: isActive ? 'var(--accent-primary)' : 'transparent',
                            transition: 'all 0.2s',
                            boxShadow: isActive ? '0 4px 12px var(--accent-glow)' : 'none'
                        })}
                    >
                        {item.icon}
                        <span style={{ fontWeight: 500 }}>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div style={{ padding: '2rem', borderTop: '1px solid var(--border-color)' }}>
                <button className="btn" style={{
                    width: '100%',
                    justifyContent: 'flex-start',
                    color: 'var(--danger)',
                    background: 'rgba(239, 68, 68, 0.1)',
                    border: '1px solid rgba(239, 68, 68, 0.2)'
                }}>
                    <LogOut size={20} />
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
