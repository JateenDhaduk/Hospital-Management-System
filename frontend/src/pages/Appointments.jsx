import { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, Plus, Clock, CheckCircle, XCircle, X } from 'lucide-react';

export default function Appointments() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [form, setForm] = useState({ patientId: '', doctorId: '', appointmentDate: '', reason: '' });

    useEffect(() => { fetchAppointments(); }, []);

    const fetchAppointments = async () => {
        try {
            const res = await axios.get('http://localhost:8080/api/appointments');
            setAppointments(res.data);
        } catch (err) { console.error('Failed to load appointments', err); }
        finally { setLoading(false); }
    };

    const openModal = () => { setError(''); setShowModal(true); };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        try {
            await axios.post('http://localhost:8080/api/appointments', {
                ...form, patientId: Number(form.patientId), doctorId: Number(form.doctorId), status: 'SCHEDULED'
            });
            setShowModal(false);
            setForm({ patientId: '', doctorId: '', appointmentDate: '', reason: '' });
            fetchAppointments();
        } catch (err) {
            setError(err?.response?.data?.message || 'Failed to book appointment.');
        } finally { setSaving(false); }
    };

    const updateStatus = async (id, status) => {
        const confirmMsg = status === 'COMPLETED' ? 'Mark this appointment as completed?' : 'Cancel this appointment?';
        if (!window.confirm(confirmMsg)) return;
        try {
            await axios.put(`http://localhost:8080/api/appointments/${id}/status?status=${status}`);
            fetchAppointments();
        } catch (err) {
            alert(err?.response?.data?.message || 'Failed to update appointment status.');
        }
    };

    const StatusBadge = ({ status }) => {
        const colors = {
            SCHEDULED: { bg: '#dbeafe', color: '#1d4ed8' },
            COMPLETED: { bg: '#d1fae5', color: '#059669' },
            CANCELLED: { bg: '#fee2e2', color: '#b91c1c' }
        };
        const style = colors[status] || colors.SCHEDULED;
        return (
            <span style={{ backgroundColor: style.bg, color: style.color, padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 600 }}>
                {status}
            </span>
        );
    };

    return (
        <div className="card animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Calendar size={24} color="var(--primary)" />
                    <h2>Appointment Schedule</h2>
                </div>
                <button className="btn btn-primary" onClick={openModal}><Plus size={18} /> Book Appointment</button>
            </div>

            {loading ? <p>Loading schedule...</p> : appointments.length === 0 ? (
                <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    <Clock size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} /><p>No appointments booked yet.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {appointments.map(appt => (
                        <div key={appt.id} style={{ padding: '1.25rem', border: '1px solid var(--border)', borderRadius: 'var(--radius)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{appt.patientName || `Patient #${appt.patientId}`}</h4>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', display: 'flex', gap: '1rem' }}>
                                    <span>Doctor: {appt.doctorName || `Doctor #${appt.doctorId}`}</span>
                                    <span>•</span>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        <Clock size={14} /> {new Date(appt.appointmentDate).toLocaleString()}
                                    </span>
                                </div>
                                {appt.reason && <p style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>Reason: {appt.reason}</p>}
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.75rem' }}>
                                <StatusBadge status={appt.status} />
                                {appt.status === 'SCHEDULED' && (
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button className="btn btn-primary" onClick={() => updateStatus(appt.id, 'COMPLETED')}
                                            style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <CheckCircle size={14} /> Complete
                                        </button>
                                        <button className="btn" onClick={() => updateStatus(appt.id, 'CANCELLED')}
                                            style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem', color: 'var(--error)', border: '1px solid var(--error)', borderRadius: 'var(--radius)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <XCircle size={14} /> Cancel
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ margin: 0 }}>Book New Appointment</h3>
                            <button className="btn" onClick={() => setShowModal(false)} style={{ padding: '0.25rem' }}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="input-group">
                                <label className="input-label">Patient ID *</label>
                                <input className="input-field" type="number" required value={form.patientId} onChange={e => setForm({...form, patientId: e.target.value})} placeholder="Enter patient ID" />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Doctor ID *</label>
                                <input className="input-field" type="number" required value={form.doctorId} onChange={e => setForm({...form, doctorId: e.target.value})} placeholder="Enter doctor/staff ID" />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Appointment Date & Time *</label>
                                <input className="input-field" type="datetime-local" required value={form.appointmentDate} onChange={e => setForm({...form, appointmentDate: e.target.value})} />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Reason *</label>
                                <input className="input-field" required value={form.reason} onChange={e => setForm({...form, reason: e.target.value})} placeholder="Reason for visit" />
                            </div>
                            {error && <p className="error-text">{error}</p>}
                            <div className="modal-actions">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Booking...' : 'Book Appointment'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
