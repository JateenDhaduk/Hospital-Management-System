import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Activity } from 'lucide-react';

export default function Login() {
    const [isRegister, setIsRegister] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const { login, register, loginWithToken } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        
        try {
            if (isRegister) {
                const data = await register(username, password, 'ADMIN');
                // Auto-login using the token returned from registration
                loginWithToken(data.token, { role: data.role, username: data.username });
            } else {
                await login(username, password);
            }
            navigate('/dashboard');
        } catch (err) {
            const msg = err?.response?.data?.details?.[0] || err?.response?.data?.message || '';
            if (isRegister) {
                setError(msg || 'Registration failed. Username must be a valid email.');
            } else {
                setError(msg || 'Invalid credentials. Please try again.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    // Auto-create test account or assume it is created? 
    // In actual case, user should be registered.

    return (
        <div className="login-container">
            <div className="login-card animate-fade-in">
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <Activity size={48} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
                    <h1 style={{ color: 'var(--text-main)' }}>HMS Portal</h1>
                    <p>{isRegister ? 'Create a new admin account' : 'Sign in to manage hospital operations efficiently'}</p>
                </div>
                
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label">Email</label>
                        <input 
                            type="email" 
                            className="input-field" 
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter your email address"
                            required
                        />
                    </div>
                    
                    <div className="input-group">
                        <label className="input-label">Password</label>
                        <input 
                            type="password" 
                            className="input-field" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Type your password"
                            required
                        />
                    </div>

                    {error && <p className="error-text">{error}</p>}
                    
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={isLoading}>
                        {isLoading ? 'Processing...' : (isRegister ? 'Register' : 'Sign In')}
                    </button>
                    <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem' }}>
                        {isRegister ? (
                            <p>Already have an account? <span onClick={() => setIsRegister(false)} style={{ color: 'var(--primary)', cursor: 'pointer' }}>Sign In</span></p>
                        ) : (
                            <p>Need an account? <span onClick={() => setIsRegister(true)} style={{ color: 'var(--primary)', cursor: 'pointer' }}>Register Here</span></p>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}
