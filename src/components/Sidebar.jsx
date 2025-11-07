import React from 'react';

function Sidebar({ activeRoute, onNavigate, onLogout }) {
	return (
		<aside className="sidebar" id="sidebar" style={{ display: 'flex', flexDirection: 'column' }}>
			<div className="sidebar__brand">
				<span className="brand-icon">
					<i className="bi bi-wind"></i>
				</span>
				<span className="brand-text">Blue Cascade</span>
			</div>
			<nav className="sidebar__nav" aria-label="Primary">
				<a className={`nav-item ${activeRoute === 'dashboard' ? 'nav-item--active' : ''}`} href="#" data-route="dashboard" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('dashboard'); }}>
					<i className="bi bi-house-door"></i>
					<span>Dashboard</span>
				</a>
				<a className={`nav-item ${activeRoute === 'tasks' ? 'nav-item--active' : ''}`} href="#" data-route="tasks" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('tasks'); }}>
					<i className="bi bi-check2-square"></i>
					<span>Task Management</span>
				</a>
				<a className={`nav-item ${activeRoute === 'manage-tasks' ? 'nav-item--active' : ''}`} href="#" data-route="manage-tasks" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('manage-tasks'); }}>
					<i className="bi bi-kanban"></i>
					<span>Manage Tasks</span>
				</a>
				<a className={`nav-item ${activeRoute === 'team' ? 'nav-item--active' : ''}`} href="#" data-route="team" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('team'); }}>
					<i className="bi bi-people"></i>
					<span>Team Members</span>
				</a>
				<a className={`nav-item ${activeRoute === 'messages' ? 'nav-item--active' : ''}`} href="#" data-route="messages" onClick={(e) => { e.preventDefault(); onNavigate && onNavigate('messages'); }}>
					<i className="bi bi-chat-dots"></i>
					<span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
						Messages
						<span className="badge" style={{ display: 'none', background: '#ef4444' }}>0</span>
					</span>
				</a>
			</nav>
			<nav className="sidebar__nav" aria-label="Secondary" style={{ marginTop: 'auto' }}>
				<a className="nav-item" href="#" onClick={(e) => { e.preventDefault(); onLogout && onLogout(); }}>
					<i className="bi bi-box-arrow-right" style={{ color: 'white' }}></i>
					<span>Logout</span>
				</a>
			</nav>
		</aside>
	);
}

export default Sidebar;
