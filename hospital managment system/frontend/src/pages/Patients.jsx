import { useState, useEffect } from 'react';
import axios from 'axios';
import { FolderHeart, Plus, Edit2, Trash2, Search, X } from 'lucide-react';

export default function Patients() {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [editingPatient, setEditingPatient] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const emptyForm = { firstName: '', lastName: '', dateOfBirth: '', phone: '', address: '', emergencyContact: '' };
    const [form, setForm] = useState(emptyForm);

    useEffect(() => { fetchPatients(); }, []);

    const fetchPatients = async () => {
        try {
            const res = await axios.get('http://localhost:8080/api/patients');
            setPatients(res.data);
        } catch (err) { console.error('Failed to load patients', err); }
        finally { setLoading(false); }
    };

    const openAddModal = () => {
        setEditingPatient(null);
        setForm(emptyForm);
        setError('');
        setShowModal(true);
    };

    const openEditModal = (patient) => {
        setEditingPatient(patient);
        setForm({
            firstName: patient.firstName || '',
            lastName: patient.lastName || '',
            dateOfBirth: patient.dateOfBirth || '',
            phone: patient.phone || '',
            address: patient.address || '',
            emergencyContact: patient.emergencyContact || ''
        });
        setError('');
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this patient record?')) return;
        try {
            await axios.delete(`http://localhost:8080/api/patients/${id}`);
            fetchPatients();
        } catch (err) {
            alert(err?.response?.data?.message || 'Failed to delete patient.');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        try {
            const payload = editingPatient ? { ...form, id: editingPatient.id, userId: editingPatient.userId } : form;
            await axios.post('http://localhost:8080/api/patients', payload);
            setShowModal(false);
            setForm(emptyForm);
            setEditingPatient(null);
            fetchPatients();
        } catch (err) {
            setError(err?.response?.data?.message || 'Failed to save patient. Please try again.');
        } finally { setSaving(false); }
    };

    const filteredPatients = patients.filter(p =>
        `${p.firstName} ${p.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="card animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <FolderHeart size={24} color="var(--primary)" />
                    <h2>Patient Management</h2>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ position: 'relative' }}>
                        <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input type="text" className="input-field" placeholder="Search patients..." value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)} style={{ paddingLeft: '2.5rem', width: '250px' }} />
                    </div>
                    <button className="btn btn-primary" onClick={openAddModal}><Plus size={18} /> Register Patient</button>
                </div>
            </div>

            {loading ? <p>Loading patient records...</p> : (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border)', color: 'var(--text-muted)' }}>
                                <th style={{ padding: '1rem' }}>ID</th>
                                <th style={{ padding: '1rem' }}>Patient Name</th>
                                <th style={{ padding: '1rem' }}>DOB</th>
                                <th style={{ padding: '1rem' }}>Contact</th>
                                <th style={{ padding: '1rem' }}>Emergency</th>
                                <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredPatients.length === 0 ? (
                                <tr><td colSpan="6" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No patients found.</td></tr>
                            ) : filteredPatients.map(patient => (
                                <tr key={patient.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem', fontWeight: 600, color: 'var(--primary)' }}>{patient.id}</td>
                                    <td style={{ padding: '1rem', fontWeight: 600, color: 'var(--primary-dark)' }}>{patient.firstName} {patient.lastName}</td>
                                    <td style={{ padding: '1rem' }}>{patient.dateOfBirth || 'Unknown'}</td>
                                    <td style={{ padding: '1rem' }}>{patient.phone || 'N/A'}</td>
                                    <td style={{ padding: '1rem' }}>{patient.emergencyContact || 'N/A'}</td>
                                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                            <button className="btn btn-secondary" onClick={() => openEditModal(patient)} style={{ padding: '0.5rem' }}><Edit2 size={16} /></button>
                                            <button className="btn" onClick={() => handleDelete(patient.id)} style={{ padding: '0.5rem', color: 'var(--error)' }}><Trash2 size={16} /></button>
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
                            <h3 style={{ margin: 0 }}>{editingPatient ? 'Edit Patient' : 'Register New Patient'}</h3>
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
                                <label className="input-label">Date of Birth</label>
                                <input className="input-field" type="date" value={form.dateOfBirth} onChange={e => setForm({...form, dateOfBirth: e.target.value})} />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Phone</label>
                                <input className="input-field" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Address</label>
                                <input className="input-field" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Emergency Contact</label>
                                <input className="input-field" value={form.emergencyContact} onChange={e => setForm({...form, emergencyContact: e.target.value})} />
                            </div>
                            {error && <p className="error-text">{error}</p>}
                            <div className="modal-actions">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : editingPatient ? 'Update Patient' : 'Register Patient'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
