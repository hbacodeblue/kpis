import React from 'react';

function RecentActivity() {
	return (
		<article className="card recent-card">
			<header className="card__header">
				<h3>Recent Activity</h3>
			</header>
			<div className="notifications-list">
				<div className="notification-item">
					<div className="notification-icon task-deleted"><i className="bi bi-trash"></i></div>
					<div className="notification-content">
						<p className="notification-title">Task Removed</p>
						<p className="notification-text">Database Cleanup was deleted</p>
						<span className="notification-time">2d ago</span>
					</div>
				</div>
				<div className="notification-item">
					<div className="notification-icon task-edited"><i className="bi bi-pencil"></i></div>
					<div className="notification-content">
						<p className="notification-title">Task Updated</p>
						<p className="notification-text">UI Update was modified</p>
						<span className="notification-time">2d ago</span>
					</div>
				</div>
				<div className="notification-item">
					<div className="notification-icon task-created"><i className="bi bi-plus-lg"></i></div>
					<div className="notification-content">
						<p className="notification-title">New Task Created</p>
						<p className="notification-text">API endpoint for KPI created</p>
						<span className="notification-time">3d ago</span>
					</div>
				</div>
			</div>
		</article>
	);
}

export default RecentActivity;
