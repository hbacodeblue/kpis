import React, { useEffect, useState } from 'react';
import { authFetch } from '../../lib/api';

function TeamPerformanceCards() {
    const [users, setUsers] = useState([]);
    useEffect(() => {
        const abortController = new AbortController();
        const { signal } = abortController;
        async function load() {
            try {
                const res = await authFetch('/api/users?sort=-created_at', { signal });
                const data = await res.json().catch(() => ({}));
                const list = Array.isArray(data) ? data : (Array.isArray(data?.data) ? data.data : []);
                setUsers(list);
            } catch (_) {
                setUsers([]);
            }
        }
        load();
        return () => abortController.abort();
    }, []);

    const gradients = [
        'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
        'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
        'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
        'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)'
    ];

    return (
		<section style={{
			background: 'linear-gradient(135deg, #f8f9fb 0%, #f0f2f7 100%)',
			padding: '18px 32px',
			borderRadius: '24px',
			minHeight: '100vh',
			fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', sans-serif"
		}}>
			<style>{`
				@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }
			`}</style>
			<div style={{ marginBottom: '48px', maxWidth: '1200px', marginLeft: 'auto', marginRight: 'auto' }}>
				<h1 style={{ fontSize: '32px', fontWeight: 600, color: '#1a1a2e', margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>Team Performance</h1>
				<p style={{ fontSize: '14px', color: '#6b7280', margin: 0, fontWeight: 400 }}>Monitor active tasks and team member status</p>
			</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', maxWidth: '1200px', marginLeft: 'auto', marginRight: 'auto' }}>
                {(users.length ? users : []).slice(0, 12).map((u, i) => (
                    <div key={u.id || i} style={{ background: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', padding: '28px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', transition: 'all 0.3s ease', cursor: 'pointer' }}
                        onMouseOver={(e) => { e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                        onMouseOut={(e) => { e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '24px' }}>
                            <div style={{ width: '56px', height: '56px', borderRadius: '12px', background: gradients[i % gradients.length], display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 600, fontSize: '20px', flexShrink: 0 }}>
                                {(u.name || '?').charAt(0).toUpperCase()}
                            </div>
                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1a1a2e', margin: '0 0 4px 0' }}>{u.name || '—'}</h3>
                                <p style={{ fontSize: '12px', color: '#9ca3af', margin: 0, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{(u.role || 'user').toString()}</p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', padding: '12px', background: '#f9fafb', borderRadius: '10px' }}>
                            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 8px rgba(16,185,129,0.6)', animation: 'pulse 2s infinite' }}></div>
                            <span style={{ fontSize: '13px', color: '#10b981', fontWeight: 600 }}>Working</span>
                            <span style={{ fontSize: '12px', color: '#6b7280', marginLeft: 'auto' }}>{' '}</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                            <div style={{ padding: '12px', background: '#f0f4ff', borderRadius: '10px', textAlign: 'center' }}>
                                <div style={{ fontSize: '20px', fontWeight: 700, color: '#3b82f6', marginBottom: '4px' }}>{u.active_tasks_count ?? 0}</div>
                                <div style={{ fontSize: '11px', color: '#6b7280', fontWeight: 500 }}>Active</div>
                            </div>
                            <div style={{ padding: '12px', background: '#f0fdf4', borderRadius: '10px', textAlign: 'center' }}>
                                <div style={{ fontSize: '20px', fontWeight: 700, color: '#10b981', marginBottom: '4px' }}>{u.completed_tasks_count ?? 0}</div>
                                <div style={{ fontSize: '11px', color: '#6b7280', fontWeight: 500 }}>Completed</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
		</section>
	);
}

export default TeamPerformanceCards;


