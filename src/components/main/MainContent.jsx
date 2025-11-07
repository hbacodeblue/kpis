import React from 'react';
import TeamButtons from './TeamButtons';
import Kpis from './Kpis';
import Charts from './Charts';
import RecentUsers from './RecentUsers';

function MainContent() {
	return (
		<main className="main">
			<section className="page-title">
				<h1>Admin Dashboard!</h1>
				<h2>Welcome, <span>Admin</span></h2>
				<p className="muted">Dashboard</p>
			</section>
			<TeamButtons />
			<Kpis />
			<Charts />
			<RecentUsers />
		</main>
	);
}

export default MainContent;
