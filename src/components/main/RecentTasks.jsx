import React from 'react';

function RecentTasks() {
	return (
		<article className="card recent-card">
			<header className="card__header">
				<h3>Recent Tasks</h3>
				<div className="pill">All Status</div>
			</header>
			<div className="recent-tasks-list">
				<div className="recent-table header">
					<div>Task</div>
					<div>Status</div>
					<div>Created</div>
				</div>
				<div className="recent-table recent-row-item">
					<div>
						<p className="recent-task-title">Design user interface mockups</p>
						<p className="recent-task-sub">Create wireframes and mockups for the new dashboard - Assigned to User</p>
						<div className="recent-inline-progress"><span style={{ width: '65%' }}></span></div>
					</div>
					<div><span className="recent-status task-status pending">Pending</span></div>
					<div className="recent-created">2025-11-02</div>
				</div>
				<div className="recent-table recent-row-item">
					<div>
						<p className="recent-task-title">Implement authentication system</p>
						<p className="recent-task-sub">Build user login and registration</p>
					</div>
					<div><span className="recent-status task-status in-progress">In Progress</span></div>
					<div className="recent-created">2025-11-02</div>
				</div>
				<div className="recent-table recent-row-item">
					<div>
						<p className="recent-task-title">Optimize API responses</p>
						<p className="recent-task-sub">Reduce payloads and add caching</p>
					</div>
					<div><span className="recent-status task-status completed">Completed</span></div>
					<div className="recent-created">2025-11-01</div>
				</div>
			</div>
		</article>
	);
}

export default RecentTasks;
