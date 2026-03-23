import { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Plus, Edit2, Trash2, X } from 'lucide-react';

export default function Staff() {
    const [staffList, setStaffList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [editingStaff, setEditingStaff] = useState(null);
    const emptyForm = { firstName: '', lastName: '', phone: '', department: '', specialization: '' };
    const [form, setForm] = useState(emptyForm);

    useEffect(() => { fetchStaff(); }, []);

    const fetchStaff = async () => {
        try {
            const res = await axios.get('http://localhost:8080/api/staff');
            setStaffList(res.data);
        } catch (err) { console.error('Failed to load staff', err); }
        finally { setLoading(false); }
    };

    const openAddModal = () => {
        setEditingStaff(null);
        setForm(emptyForm);
        setError('');
        setShowModal(true);
    };

    const openEditModal = (staff) => {
        setEditingStaff(staff);
        setForm({
            firstName: staff.firstName || '',
            lastName: staff.lastName || '',
            phone: staff.phone || '',
            department: staff.department || '',
            specialization: staff.specialization || ''
        });
        setError('');
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this staff member?')) return;
        try {
            await axios.delete(`http://localhost:8080/api/staff/${id}`);
            fetchStaff();
        } catch (err) {
            alert(err?.response?.data?.message || 'Failed to delete staff member.');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        try {
            const payload = editingStaff ? { ...form, id: editingStaff.id, userId: editingStaff.userId } : form;
            await axios.post('http://localhost:8080/api/staff', payload);
            setShowModal(false);
            setForm(emptyForm);
            setEditingStaff(null);
            fetchStaff();
        } catch (err) {
            setError(err?.response?.data?.message || 'Failed to save staff. Please try again.');
        } finally { setSaving(false); }
    };

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Users size={24} color="var(--primary)" />
                    <h2>Staff Directory</h2>
                </div>
                <button className="btn btn-primary" onClick={openAddModal}><Plus size={18} /> Add Staff</button>
            </div>

            {loading ? <p>Loading staff data...</p> : (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border)', color: 'var(--text-muted)' }}>
                                <th style={{ padding: '1rem' }}>ID</th>
                                <th style={{ padding: '1rem' }}>Name</th>
                                <th style={{ padding: '1rem' }}>Department</th>
                                <th style={{ padding: '1rem' }}>Specialization</th>
                                <th style={{ padding: '1rem' }}>Phone</th>
                                <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {staffList.length === 0 ? (
                                <tr><td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No staff members found.</td></tr>
                            ) : staffList.map(staff => (
                                <tr key={staff.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem', fontWeight: 600, color: 'var(--primary)' }}>{staff.id}</td>
                                    <td style={{ padding: '1rem', fontWeight: 500 }}>{staff.firstName} {staff.lastName}</td>
                                    <td style={{ padding: '1rem' }}>{staff.department || 'N/A'}</td>
                                    <td style={{ padding: '1rem' }}>{staff.specialization || 'N/A'}</td>
                                    <td style={{ padding: '1rem' }}>{staff.phone || 'N/A'}</td>
                                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                            <button className="btn btn-secondary" onClick={() => openEditModal(staff)} style={{ padding: '0.5rem' }}><Edit2 size={16} /></button>
                                            <button className="btn" onClick={() => handleDelete(staff.id)} style={{ padding: '0.5rem', color: 'var(--error)' }}><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ margin: 0 }}>{editingStaff ? 'Edit Staff' : 'Add New Staff'}</h3>
                            <button className="btn" onClick={() => setShowModal(false)} style={{ padding: '0.25rem' }}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="input-group">
                                <label className="input-label">First Name *</label>
                                <input className="input-field" required value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Last Name *</label>
                                <input className="input-field" required value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Phone</label>
                                <input className="input-field" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Department</label>
                                <input className="input-field" value={form.department} onChange={e => setForm({...form, department: e.target.value})} />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Specialization</label>
                                <input className="input-field" value={form.specialization} onChange={e => setForm({...form, specialization: e.target.value})} />
                            </div>
                            {error && <p className="error-text">{error}</p>}
                            <div className="modal-actions">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : editingStaff ? 'Update Staff' : 'Add Staff'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
