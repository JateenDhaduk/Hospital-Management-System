import { Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
    Activity, 
    LayoutDashboard, 
    Users, 
    Calendar, 
    FolderHeart, 
    Package, 
    CreditCard,
    LogOut 
} from 'lucide-react';

export default function Layout() {
    const { user, logout } = useAuth();

    const navItems = [
        { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { path: '/staff', label: 'Staff Directory', icon: <Users size={20} /> },
        { path: '/patients', label: 'Patients', icon: <FolderHeart size={20} /> },
        { path: '/appointments', label: 'Appointments', icon: <Calendar size={20} /> },
        { path: '/inventory', label: 'Inventory', icon: <Package size={20} /> },
        { path: '/billing', label: 'Billing', icon: <CreditCard size={20} /> },
    ];

    return (
        <div className="app-container">
            <aside className="sidebar">
                <div className="sidebar-logo">
                    <Activity size={28} />
                    <span>HMS Pro</span>
                </div>
                
                <nav style={{ flex: 1 }}>
                    {navItems.map(item => (
                        <NavLink 
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <button onClick={logout} className="btn btn-secondary" style={{ width: '100%' }}>
                    <LogOut size={18} /> Logout
                </button>
            </aside>
            
            <main className="main-content bg-slate-50">
                <header className="topbar">
                    <div>
                        <h2>Welcome back, {user?.username} 👋</h2>
                        <p>Here's what's happening at your hospital today.</p>
                    </div>
                    <div className="user-profile">
                        <div className="avatar">
                            {user?.username?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{user?.username}</div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{user?.role}</div>
                        </div>
                    </div>
                </header>
                
                <div className="animate-fade-in">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
