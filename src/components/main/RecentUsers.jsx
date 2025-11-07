import React, { useEffect, useState } from 'react';
import { authFetch } from '../../lib/api';

function RecentUsers() {
    // NOTE: previously hardcoded tasks list kept below as comment for reference.
    const [tasks, setTasks] = useState([]);
    const [loadingTasks, setLoadingTasks] = useState(true);

    useEffect(() => {
        const abortController = new AbortController();
        const { signal } = abortController;
        async function loadTasks() {
            setLoadingTasks(true);
            try {
                const res = await authFetch('/api/tasks?limit=10&sort=-created_at', { signal });
                const data = await res.json().catch(() => ({}));
                const list = Array.isArray(data) ? data : (Array.isArray(data?.data) ? data.data : []);
                const normalized = list.slice(0, 10).map((t) => ({
                    id: t?.id,
                    title: t?.title || t?.name || t?.summary || 'Untitled task',
                    description: t?.description || t?.details || '',
                    icon: 'assignment',
                    // map status and priority to existing classes
                    status: (t?.status || t?.state || '').toString().toLowerCase(),
                    priority: (t?.priority || t?.severity || 'medium').toString().toLowerCase(),
                    time: (t?.created_at || t?.createdAt || '').toString().slice(0, 16).replace('T', ' ')
                }))
                setTasks(normalized)
            } catch (e) {
                if (e.name !== 'AbortError') setTasks([])
            } finally {
                setLoadingTasks(false)
            }
        }
        loadTasks()
        return () => abortController.abort()
    }, [])

    // Avatar pool to keep existing avatars while replacing content with API data
    const avatarPool = [
        'https://i.pravatar.cc/150?img=6',
        'https://i.pravatar.cc/150?img=7',
        'https://i.pravatar.cc/150?img=8',
        'https://i.pravatar.cc/150?img=9',
        'https://i.pravatar.cc/150?img=10',
        'https://i.pravatar.cc/150?img=11',
        'https://i.pravatar.cc/150?img=12',
        'https://i.pravatar.cc/150?img=13',
        'https://i.pravatar.cc/150?img=14',
        'https://i.pravatar.cc/150?img=15'
    ];
    const [users2, setUsers2] = useState([]);
    const [loadingUsers, setLoadingUsers] = useState(true);

	const handleAction = (cardIndex, userIndex, action) => {
		if (cardIndex === 2) {
			setUsers2(prevUsers => {
				const updated = [...prevUsers];
				updated[userIndex] = { ...updated[userIndex], action };
				return updated;
			});
		}
	};

    // Fetch users and map onto existing avatars; keep avatars, replace text fields
    useEffect(() => {
        const abortController = new AbortController();
        const { signal } = abortController;
        async function loadUsers() {
            setLoadingUsers(true)
            try {
                const res = await authFetch('/api/users?limit=10&sort=-created_at', { signal })
                const data = await res.json().catch(() => ({}))
                const list = Array.isArray(data) ? data : (Array.isArray(data?.data) ? data.data : [])
                const mapped = list.slice(0, 10).map((api, i) => {
                    const name = api?.name || api?.full_name || api?.username || '—'
                    const text = api?.email || api?.role || ''
                    const created = (api?.created_at || api?.createdAt || '').toString().slice(0, 16).replace('T', ' ')
                    const live = api?.status ? String(api.status).toLowerCase() === 'active' : (api?.is_active || api?.active || false)
                    return {
                        img: avatarPool[i % avatarPool.length],
                        name,
                        text,
                        time: created,
                        live
                    }
                })
                setUsers2(mapped)
            } catch (_) {
                // keep avatars as-is if fetch fails
            } finally {
                setLoadingUsers(false)
            }
        }
        loadUsers()
        return () => abortController.abort()
    }, [])

	const renderTasksCard = () => (
		<div className="table-card card Recent-Tasks" style={{ flex: '1 1 0', minWidth: 0 }}>
			<div className="card-header">
				<div className="header-inner">
					<h5>Recent Tasks</h5>
				</div>
			</div>
            <div className="card-body scrollable-content">
				<div className="table-responsive">
					<table className="mb-0 table table-hover recent-users-table" role="table" aria-describedby="recent-tasks-desc">
						<tbody>
                            {loadingTasks ? (
                                <tr><td colSpan="4">Loading...</td></tr>
                            ) : tasks.map((task, idx) => (
								<tr key={idx}>
									<td style={{ width: '56px' }}>
										<span className="material-icons task-icon">{task.icon}</span>
									</td>
									<td>
										<h6 className="mb-1">{task.title}</h6>
										<p className="m-0">{task.description}</p>
									</td>
									<td className="status-cell" style={{ width: '150px' }}>
										<span
                                            className={`dot ${task.status?.includes('complete') ? 'success' : task.status?.includes('progress') ? 'warning' : 'danger'}`}
											aria-hidden="true"
										></span>
										<span className="date-text">{task.time}</span>
									</td>
									<td style={{ width: '150px' }}>
										<span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
									</td>
								</tr>
                            ))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);

    const renderCard = (users, cardIndex, title) => (
		<div className="table-card card Recent-Users" style={{ flex: '1 1 0', minWidth: 0 }}>
			<div className="card-header">
				<div className="header-inner">
					<h5>{title}</h5>
				</div>
			</div>
			<div className="card-body scrollable-content">
				<div className="table-responsive">
					<table className="mb-0 table table-hover recent-users-table" role="table" aria-describedby={`recent-users-desc-${cardIndex}`}>
						<tbody>
                            {loadingUsers ? (
                                <tr><td colSpan="4">Loading...</td></tr>
                            ) : users.map((user, idx) => (
								<tr key={idx}>
									<td style={{ width: '56px' }}>
										<img src={user.img} width="40" height="40" alt={user.name} />
									</td>
									<td>
										<h6 className="mb-1">{user.name}</h6>
										<p className="m-0">{user.text}</p>
									</td>
									<td className="status-cell" style={{ width: '150px' }}>
										<span
											className={`dot ${user.live ? 'success' : 'danger'}`}
											aria-hidden="true"
										></span>
										<span className="date-text">{user.time}</span>
									</td>
									<td style={{ width: '150px' }}>
										<button
											className={`badge reject ${user.action === 'reject' ? 'disabled' : ''}`}
											onClick={() => handleAction(cardIndex, idx, 'reject')}
											disabled={user.action === 'reject' || user.action === 'approve'}
											aria-label={`Reject ${user.name}`}
										>
											{user.action === 'reject' ? 'Rejected' : 'Reject'}
										</button>
										<button
											className={`badge approve ${user.action === 'approve' ? 'disabled' : ''}`}
											onClick={() => handleAction(cardIndex, idx, 'approve')}
											disabled={user.action === 'reject' || user.action === 'approve'}
											aria-label={`Approve ${user.name}`}
										>
											{user.action === 'approve' ? 'Approved' : 'Approve'}
										</button>
									</td>
								</tr>
                            ))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);

	return (
		<section aria-label="Recent Users" style={{ marginTop: '24px', width: '100%', padding: '0 12px' }}>
			<link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons" />
			<style
				dangerouslySetInnerHTML={{
					__html: `
            .recent-users-container {
              display: flex;
              gap: 24px;
              width: 100%;
              align-items: flex-start;
            }
            .table-card {
              background: #fff;
              border-radius: 10px;
              box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
              overflow: hidden;
              border: 1px solid #f1f1f1;
              display: flex;
              flex-direction: column;
              height: 500px;
              max-height: 500px;
            }
            .table-card .card-header {
              padding: 16px 20px;
              border-bottom: 1px solid #e9ecef;
              background: linear-gradient(90deg, rgba(244, 247, 250, 0.6), rgba(255, 255, 255, 0));
              flex-shrink: 0;
            }
            .table-card .card-header h5 {
              margin: 0;
              color: #1d2630;
              font-size: 1.05rem;
              font-weight: 600;
            }
            .table-card .card-body {
              padding: 0;
              flex: 1 1 0%;
              overflow: hidden;
              display: flex;
              flex-direction: column;
              min-height: 0;
            }
            .scrollable-content {
              padding: 14px;
              overflow-y: auto !important;
              overflow-x: hidden !important;
              flex: 1;
              min-height: 0;
              scrollbar-width: thin;
              scrollbar-color: #c1c1c1 #f1f1f1;
            }
            .scrollable-content::-webkit-scrollbar {
              width: 8px;
              display: block !important;
            }
            .scrollable-content::-webkit-scrollbar-track {
              background: #f1f1f1;
              border-radius: 10px;
              margin: 4px 0;
            }
            .scrollable-content::-webkit-scrollbar-thumb {
              background: #c1c1c1;
              border-radius: 10px;
              border: 1px solid #f1f1f1;
            }
            .scrollable-content::-webkit-scrollbar-thumb:hover {
              background: #a8a8a8;
            }
            .table-responsive {
              width: 100%;
              overflow: visible;
            }
            table {
              width: 100%;
              border-collapse: collapse;
            }
            tbody tr {
              border-bottom: 1px solid #f1f1f1;
              transition: background 0.12s ease;
            }
            tbody tr:hover {
              background: #f3f5f7;
            }
            td {
              padding: 12px 8px;
              vertical-align: middle;
            }
            td img {
              border-radius: 50%;
              display: block;
            }
            .task-icon {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              width: 40px;
              height: 40px;
              border-radius: 8px;
              background: #f0f4f8;
              color: #4f8cff;
              font-size: 20px;
            }
            .recent-users-table h6 {
              margin: 0;
              font-size: 0.95rem;
              color: #262626;
              font-weight: 600;
            }
            .recent-users-table p.m-0 {
              margin: 0;
              color: rgba(33, 37, 41, 0.5);
              font-size: 0.8rem;
            }
            .status-cell {
              white-space: nowrap;
              color: rgba(33, 37, 41, 0.5);
              font-size: 0.82rem;
            }
            .status-cell .dot {
              display: inline-block;
              width: 10px;
              height: 10px;
              border-radius: 50%;
              margin-right: 8px;
              vertical-align: middle;
            }
            .dot.success {
              background: #1de9b6;
            }
            .dot.danger {
              background: #f44236;
            }
            .dot.warning {
              background: #f4c22b;
            }
            .priority-badge {
              display: inline-block;
              padding: 4px 8px;
              border-radius: 4px;
              font-size: 0.75rem;
              font-weight: 600;
              text-transform: uppercase;
            }
            .priority-high {
              background: #ffebee;
              color: #c62828;
            }
            .priority-medium {
              background: #fff3e0;
              color: #e65100;
            }
            .priority-low {
              background: #e8f5e9;
              color: #2e7d32;
            }
            .badge {
              display: inline-block;
              padding: 6px 8px;
              border-radius: 6px;
              font-size: 0.78rem;
              margin-right: 6px;
              cursor: pointer;
              border: 1px solid transparent;
              background: transparent;
              color: #5b6b79;
              border-color: #e9ecef;
              transition: all 0.2s ease;
            }
            .badge:hover:not(.disabled) {
              opacity: 0.8;
            }
            .badge.approve {
              background: #04a9f5;
              color: #fff;
              border-color: #04a9f5;
            }
            .badge.reject.disabled {
              opacity: 0.5;
              cursor: default;
            }
            .badge.approve.disabled {
              opacity: 0.5;
              cursor: default;
            }
            .date-text {
              font-size: 0.82rem;
              color: rgba(33, 37, 41, 0.75);
            }
            .mb-0 {
              margin-bottom: 0;
            }
            .mb-1 {
              margin-bottom: 0.25rem;
            }
            @media (max-width: 1200px) {
              .recent-users-container {
                flex-direction: column;
              }
            }
            @media (max-width: 900px) {
              section[aria-label="Recent Users"] {
                padding: 0 12px;
              }
            }
          `
				}}
			/>
			<div className="recent-users-container">
				{renderTasksCard()}
				{renderCard(users2, 2, 'Recent Users')}
			</div>
		</section>
	);
}

export default RecentUsers;

