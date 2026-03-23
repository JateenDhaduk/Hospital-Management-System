import { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Calendar, FolderHeart, CreditCard, ArrowRight, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StatCard = ({ title, value, icon, linkText, color, onClick }) => (
    <div className="card" onClick={onClick} style={{ cursor: 'pointer' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div>
                <p style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-muted)' }}>{title}</p>
                <h3 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-main)' }}>{value}</h3>
            </div>
            <div style={{ padding: '0.75rem', borderRadius: '0.75rem', backgroundColor: color, color: 'white' }}>
                {icon}
            </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 500 }}>
            {linkText} <ArrowRight size={16} />
        </div>
    </div>
);

const StatusBadge = ({ status }) => {
    const colors = {
        SCHEDULED: { bg: '#dbeafe', color: '#1d4ed8' },
        COMPLETED: { bg: '#d1fae5', color: '#059669' },
        CANCELLED: { bg: '#fee2e2', color: '#b91c1c' }
    };
    const s = colors[status] || colors.SCHEDULED;
    return (
        <span style={{ backgroundColor: s.bg, color: s.color, padding: '0.2rem 0.6rem', borderRadius: '99px', fontSize: '0.7rem', fontWeight: 600 }}>
            {status}
        </span>
    );
};

export default function Dashboard() {
    const navigate = useNavigate();
    const [stats, setStats] = useState({ patients: 0, appointments: 0, staff: 0, revenue: 0 });
    const [appointments, setAppointments] = useState([]);
    const [lowStock, setLowStock] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [patientsRes, staffRes, appointmentsRes, billsRes, inventoryRes] = await Promise.all([
                    axios.get('http://localhost:8080/api/patients').catch(() => ({ data: [] })),
                    axios.get('http://localhost:8080/api/staff').catch(() => ({ data: [] })),
                    axios.get('http://localhost:8080/api/appointments').catch(() => ({ data: [] })),
                    axios.get('http://localhost:8080/api/billing').catch(() => ({ data: [] })),
                    axios.get('http://localhost:8080/api/inventory').catch(() => ({ data: [] })),
                ]);

                const totalRevenue = billsRes.data.reduce((sum, b) => sum + (b.amountPaid || 0), 0);
                const lowStockItems = inventoryRes.data.filter(item => item.quantity <= item.reorderLevel);

                setStats({
                    patients: patientsRes.data.length,
                    appointments: appointmentsRes.data.length,
                    staff: staffRes.data.length,
                    revenue: totalRevenue
                });
                setAppointments(appointmentsRes.data.slice(0, 5)); // latest 5
                setLowStock(lowStockItems.slice(0, 5));
            } catch (err) {
                console.error('Failed to load dashboard data', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <StatCard 
                    title="Total Patients" 
                    value={loading ? '...' : stats.patients}
                    icon={<FolderHeart size={24} />} 
                    linkText="View all patients"
                    color="var(--primary)"
                    onClick={() => navigate('/patients')}
                />
                <StatCard 
                    title="Total Appointments" 
                    value={loading ? '...' : stats.appointments}
                    icon={<Calendar size={24} />} 
                    linkText="View schedule"
                    color="var(--secondary)"
                    onClick={() => navigate('/appointments')}
                />
                <StatCard 
                    title="Active Staff" 
                    value={loading ? '...' : stats.staff}
                    icon={<Users size={24} />} 
                    linkText="Manage staff"
                    color="#f59e0b"
                    onClick={() => navigate('/staff')}
                />
                <StatCard 
                    title="Revenue Collected" 
                    value={loading ? '...' : `₹${stats.revenue.toLocaleString('en-IN')}`}
                    icon={<CreditCard size={24} />} 
                    linkText="View billing"
                    color="#8b5cf6"
                    onClick={() => navigate('/billing')}
                />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Calendar size={20} color="var(--primary)" /> Recent Appointments
                    </h3>
                    {loading ? <p>Loading...</p> : appointments.length === 0 ? (
                        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', border: '1px dashed var(--border)', borderRadius: 'var(--radius)' }}>
                            <Clock size={32} style={{ margin: '0 auto 0.5rem', opacity: 0.4 }} />
                            <p>No appointments booked yet.</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {appointments.map(appt => (
                                <div key={appt.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
                                    <div>
                                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{appt.patientName || `Patient #${appt.patientId}`}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', gap: '0.75rem', marginTop: '0.25rem' }}>
                                            <span>Dr. {appt.doctorName || `#${appt.doctorId}`}</span>
                                            <span>•</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                                <Clock size={12} /> {new Date(appt.appointmentDate).toLocaleString()}
                                            </span>
                                        </div>
                                    </div>
                                    <StatusBadge status={appt.status} />
                                </div>
                            ))}
                            {stats.appointments > 5 && (
                                <button className="btn btn-secondary" onClick={() => navigate('/appointments')}
                                    style={{ alignSelf: 'center', marginTop: '0.5rem', fontSize: '0.8rem' }}>
                                    View all {stats.appointments} appointments
                                </button>
                            )}
                        </div>
                    )}
                </div>
                
                <div className="card">
                    <h3 style={{ marginBottom: '1.5rem' }}>Low Stock Alerts</h3>
                    {loading ? <p>Loading...</p> : lowStock.length === 0 ? (
                        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', border: '1px dashed var(--border)', borderRadius: 'var(--radius)' }}>
                            <CheckCircle size={32} style={{ margin: '0 auto 0.5rem', opacity: 0.4, color: 'var(--success)' }} />
                            <p>All items in stock!</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {lowStock.map((item, i) => (
                                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: i !== lowStock.length - 1 ? '1px solid var(--border)' : 'none' }}>
                                    <div>
                                        <div style={{ fontWeight: 500, fontSize: '0.875rem' }}>{item.itemName}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--error)' }}>Reorder needed</div>
                                    </div>
                                    <div style={{ fontWeight: 600, color: 'var(--error)' }}>{item.quantity} {item.unit}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
