import { useState, useEffect } from 'react';
import axios from 'axios';
import { CreditCard, IndianRupee, X } from 'lucide-react';

export default function Billing() {
    const [bills, setBills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [showPayModal, setShowPayModal] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [payBill, setPayBill] = useState(null);
    const [payAmount, setPayAmount] = useState('');
    const [form, setForm] = useState({ patientId: '', services: '', totalAmount: '', discount: '0', amountPaid: '0' });

    useEffect(() => { fetchBills(); }, []);

    const fetchBills = async () => {
        try {
            const res = await axios.get('http://localhost:8080/api/billing');
            setBills(res.data);
        } catch (err) { console.error('Failed to load bills', err); }
        finally { setLoading(false); }
    };

    const openModal = () => { setError(''); setShowModal(true); };

    const openPayModal = (bill) => {
        setPayBill(bill);
        const remaining = bill.totalAmount - (bill.discount || 0) - (bill.amountPaid || 0);
        setPayAmount(remaining > 0 ? remaining.toFixed(2) : '0');
        setError('');
        setShowPayModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        try {
            await axios.post('http://localhost:8080/api/billing', {
                patientId: Number(form.patientId), services: form.services,
                totalAmount: Number(form.totalAmount), discount: Number(form.discount), amountPaid: Number(form.amountPaid), status: 'UNPAID'
            });
            setShowModal(false);
            setForm({ patientId: '', services: '', totalAmount: '', discount: '0', amountPaid: '0' });
            fetchBills();
        } catch (err) {
            setError(err?.response?.data?.message || 'Failed to generate invoice.');
        } finally { setSaving(false); }
    };

    const handlePayment = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        try {
            await axios.put(`http://localhost:8080/api/billing/${payBill.id}/pay?amountPaid=${Number(payAmount)}`);
            setShowPayModal(false);
            fetchBills();
        } catch (err) {
            setError(err?.response?.data?.message || 'Failed to record payment.');
        } finally { setSaving(false); }
    };

    return (
        <div className="card animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <CreditCard size={24} color="var(--primary)" />
                    <h2>Billing & Invoices</h2>
                </div>
                <button className="btn btn-primary" onClick={openModal}><IndianRupee size={18} /> Generate Invoice</button>
            </div>

            {loading ? <p>Loading invoices...</p> : (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border)', color: 'var(--text-muted)' }}>
                                <th style={{ padding: '1rem' }}>Invoice ID</th>
                                <th style={{ padding: '1rem' }}>Patient</th>
                                <th style={{ padding: '1rem' }}>Date</th>
                                <th style={{ padding: '1rem' }}>Total</th>
                                <th style={{ padding: '1rem' }}>Paid</th>
                                <th style={{ padding: '1rem' }}>Status</th>
                                <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bills.length === 0 ? (
                                <tr><td colSpan="7" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>No billing records.</td></tr>
                            ) : bills.map(bill => {
                                const remaining = bill.totalAmount - (bill.discount || 0) - (bill.amountPaid || 0);
                                return (
                                    <tr key={bill.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                        <td style={{ padding: '1rem', fontWeight: 600 }}>#INV-{bill.id.toString().padStart(4, '0')}</td>
                                        <td style={{ padding: '1rem' }}>{bill.patientName || `Patient #${bill.patientId}`}</td>
                                        <td style={{ padding: '1rem' }}>{bill.billDate ? new Date(bill.billDate).toLocaleDateString() : 'N/A'}</td>
                                        <td style={{ padding: '1rem', fontWeight: 600 }}>₹{bill.totalAmount?.toFixed(2)}</td>
                                        <td style={{ padding: '1rem' }}>₹{bill.amountPaid?.toFixed(2)}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{ 
                                                padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.75rem', fontWeight: 600,
                                                backgroundColor: bill.status === 'PAID' ? '#d1fae5' : bill.status === 'UNPAID' ? '#fee2e2' : '#fef3c7',
                                                color: bill.status === 'PAID' ? '#059669' : bill.status === 'UNPAID' ? '#dc2626' : '#d97706'
                                            }}>
                                                {bill.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem', textAlign: 'right' }}>
                                            {bill.status !== 'PAID' && remaining > 0 && (
                                                <button className="btn btn-primary" onClick={() => openPayModal(bill)}
                                                    style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                                                    <IndianRupee size={14} /> Record Payment
                                                </button>
                                            )}
                                            {bill.status === 'PAID' && (
                                                <span style={{ color: 'var(--success)', fontWeight: 500, fontSize: '0.875rem' }}>✓ Fully Paid</span>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Generate Invoice Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ margin: 0 }}>Generate New Invoice</h3>
                            <button className="btn" onClick={() => setShowModal(false)} style={{ padding: '0.25rem' }}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="input-group">
                                <label className="input-label">Patient ID *</label>
                                <input className="input-field" type="number" required value={form.patientId} onChange={e => setForm({...form, patientId: e.target.value})} placeholder="Enter patient ID" />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Services *</label>
                                <input className="input-field" required value={form.services} onChange={e => setForm({...form, services: e.target.value})} placeholder="Consultation, X-Ray..." />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Total Amount (₹) *</label>
                                <input className="input-field" type="number" step="0.01" required value={form.totalAmount} onChange={e => setForm({...form, totalAmount: e.target.value})} />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Discount (₹)</label>
                                <input className="input-field" type="number" step="0.01" value={form.discount} onChange={e => setForm({...form, discount: e.target.value})} />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Amount Paid (₹)</label>
                                <input className="input-field" type="number" step="0.01" value={form.amountPaid} onChange={e => setForm({...form, amountPaid: e.target.value})} />
                            </div>
                            {error && <p className="error-text">{error}</p>}
                            <div className="modal-actions">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Generating...' : 'Generate Invoice'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Record Payment Modal */}
            {showPayModal && (
                <div className="modal-overlay" onClick={() => setShowPayModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '400px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ margin: 0 }}>Record Payment</h3>
                            <button className="btn" onClick={() => setShowPayModal(false)} style={{ padding: '0.25rem' }}><X size={20} /></button>
                        </div>
                        <div style={{ padding: '1rem', background: 'var(--bg-light)', borderRadius: 'var(--radius)', marginBottom: '1rem' }}>
                            <p style={{ margin: '0 0 0.5rem', fontWeight: 600 }}>Invoice #INV-{payBill?.id.toString().padStart(4, '0')}</p>
                            <p style={{ margin: '0 0 0.25rem', fontSize: '0.875rem' }}>Total: ₹{payBill?.totalAmount?.toFixed(2)}</p>
                            <p style={{ margin: '0 0 0.25rem', fontSize: '0.875rem' }}>Already Paid: ₹{payBill?.amountPaid?.toFixed(2)}</p>
                            <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: 600, color: 'var(--error)' }}>
                                Remaining: ₹{(payBill?.totalAmount - (payBill?.discount || 0) - (payBill?.amountPaid || 0)).toFixed(2)}
                            </p>
                        </div>
                        <form onSubmit={handlePayment}>
                            <div className="input-group">
                                <label className="input-label">Amount to Pay (₹)</label>
                                <input className="input-field" type="number" step="0.01" required value={payAmount} onChange={e => setPayAmount(e.target.value)} />
                            </div>
                            {error && <p className="error-text">{error}</p>}
                            <div className="modal-actions">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowPayModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Processing...' : 'Confirm Payment'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
