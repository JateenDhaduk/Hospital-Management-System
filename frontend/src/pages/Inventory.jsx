import { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, Plus, AlertTriangle, ArrowUpDown, X } from 'lucide-react';

export default function Inventory() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [showStockModal, setShowStockModal] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [stockItem, setStockItem] = useState(null);
    const [stockChange, setStockChange] = useState('');
    const emptyForm = { itemName: '', category: '', quantity: '', unit: '', reorderLevel: '', supplierInfo: '' };
    const [form, setForm] = useState(emptyForm);

    useEffect(() => { fetchInventory(); }, []);

    const fetchInventory = async () => {
        try {
            const res = await axios.get('http://localhost:8080/api/inventory');
            setItems(res.data);
        } catch (err) { console.error('Failed to load inventory', err); }
        finally { setLoading(false); }
    };

    const openAddModal = () => { setForm(emptyForm); setError(''); setShowModal(true); };

    const openStockModal = (item) => {
        setStockItem(item);
        setStockChange('');
        setError('');
        setShowStockModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        try {
            await axios.post('http://localhost:8080/api/inventory', {
                ...form, quantity: Number(form.quantity), reorderLevel: Number(form.reorderLevel)
            });
            setShowModal(false);
            setForm(emptyForm);
            fetchInventory();
        } catch (err) {
            setError(err?.response?.data?.message || 'Failed to add item.');
        } finally { setSaving(false); }
    };

    const handleStockUpdate = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        try {
            await axios.put(`http://localhost:8080/api/inventory/${stockItem.id}/update-stock?quantityChange=${Number(stockChange)}`);
            setShowStockModal(false);
            fetchInventory();
        } catch (err) {
            setError(err?.response?.data?.message || 'Failed to update stock.');
        } finally { setSaving(false); }
    };

    return (
        <div className="card animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Package size={24} color="var(--primary)" />
                    <h2>Inventory Management</h2>
                </div>
                <button className="btn btn-primary" onClick={openAddModal}><Plus size={18} /> Add Stock Item</button>
            </div>

            {loading ? <p>Loading inventory...</p> : (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid var(--border)', color: 'var(--text-muted)' }}>
                                <th style={{ padding: '1rem' }}>Item Name</th>
                                <th style={{ padding: '1rem' }}>Category</th>
                                <th style={{ padding: '1rem' }}>In Stock</th>
                                <th style={{ padding: '1rem' }}>Supplier</th>
                                <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.length === 0 ? (
                                <tr><td colSpan="5" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Inventory is empty.</td></tr>
                            ) : items.map(item => {
                                const isLow = item.quantity <= item.reorderLevel;
                                return (
                                    <tr key={item.id} style={{ borderBottom: '1px solid var(--border)', backgroundColor: isLow ? '#fef2f2' : 'transparent' }}>
                                        <td style={{ padding: '1rem', fontWeight: 500 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                {item.itemName}
                                                {isLow && <AlertTriangle size={16} color="var(--error)" />}
                                            </div>
                                        </td>
                                        <td style={{ padding: '1rem' }}>{item.category}</td>
                                        <td style={{ padding: '1rem', color: isLow ? 'var(--error)' : 'inherit', fontWeight: isLow ? 600 : 'normal' }}>
                                            {item.quantity} {item.unit}
                                        </td>
                                        <td style={{ padding: '1rem' }}>{item.supplierInfo || 'N/A'}</td>
                                        <td style={{ padding: '1rem', textAlign: 'right' }}>
                                            <button className="btn btn-secondary" onClick={() => openStockModal(item)}
                                                style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                                                <ArrowUpDown size={14} /> Update Stock
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Add Item Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ margin: 0 }}>Add Stock Item</h3>
                            <button className="btn" onClick={() => setShowModal(false)} style={{ padding: '0.25rem' }}><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="input-group">
                                <label className="input-label">Item Name *</label>
                                <input className="input-field" required value={form.itemName} onChange={e => setForm({...form, itemName: e.target.value})} placeholder="e.g. Paracetamol 500mg" />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Category *</label>
                                <input className="input-field" required value={form.category} onChange={e => setForm({...form, category: e.target.value})} placeholder="e.g. Medicine, Equipment" />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Quantity *</label>
                                <input className="input-field" type="number" required value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Unit *</label>
                                <input className="input-field" required value={form.unit} onChange={e => setForm({...form, unit: e.target.value})} placeholder="e.g. strips, boxes" />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Reorder Level</label>
                                <input className="input-field" type="number" value={form.reorderLevel} onChange={e => setForm({...form, reorderLevel: e.target.value})} />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Supplier Info</label>
                                <input className="input-field" value={form.supplierInfo} onChange={e => setForm({...form, supplierInfo: e.target.value})} />
                            </div>
                            {error && <p className="error-text">{error}</p>}
                            <div className="modal-actions">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Add Item'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Update Stock Modal */}
            {showStockModal && (
                <div className="modal-overlay" onClick={() => setShowStockModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '400px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <h3 style={{ margin: 0 }}>Update Stock</h3>
                            <button className="btn" onClick={() => setShowStockModal(false)} style={{ padding: '0.25rem' }}><X size={20} /></button>
                        </div>
                        <p style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
                            <strong>{stockItem?.itemName}</strong> — Current stock: <strong>{stockItem?.quantity} {stockItem?.unit}</strong>
                        </p>
                        <form onSubmit={handleStockUpdate}>
                            <div className="input-group">
                                <label className="input-label">Quantity Change (use negative to reduce)</label>
                                <input className="input-field" type="number" required value={stockChange} onChange={e => setStockChange(e.target.value)} placeholder="e.g. 50 or -10" />
                            </div>
                            {error && <p className="error-text">{error}</p>}
                            <div className="modal-actions">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowStockModal(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Updating...' : 'Update Stock'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
