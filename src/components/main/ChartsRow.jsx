import React from 'react';

function ChartsRow() {
	return (
		<section className="grid-3">
			<article className="card">
				<header className="card__header">
					<h3>Total Sales</h3>
				</header>
				<div className="chart-wrap">
					{/* chart placeholder */}
				</div>
				<ul className="legend">
					<li><span className="dot dot--direct"></span>Direct Sales <strong>$2346</strong></li>
					<li><span className="dot dot--referral"></span>Referral Sales <strong>$2108</strong></li>
					<li><span className="dot dot--affiliate"></span>Affiliate Sales <strong>$1204</strong></li>
				</ul>
			</article>
			<article className="card">
				<header className="card__header">
					<h3>Net Income</h3>
				</header>
				<div className="chart-wrap">
					{/* chart placeholder */}
				</div>
				<p className="muted center">Sales for this month</p>
			</article>
			<article className="card">
				<header className="card__header">
					<h3>Earning by Location</h3>
				</header>
				<div className="map-skeleton"></div>
				<ul className="location-list">
					<li>
						<span className="muted">India</span>
						<div className="progress" aria-hidden="true"><span className="progress__bar" style={{ '--value': '80%' }}></span></div>
						<strong>28%</strong>
					</li>
					<li>
						<span className="muted">UK</span>
						<div className="progress"><span className="progress__bar" style={{ '--value': '60%' }}></span></div>
						<strong>21%</strong>
					</li>
					<li>
						<span className="muted">USA</span>
						<div className="progress"><span className="progress__bar" style={{ '--value': '50%' }}></span></div>
						<strong>18%</strong>
					</li>
					<li>
						<span className="muted">China</span>
						<div className="progress"><span className="progress__bar" style={{ '--value': '40%' }}></span></div>
						<strong>12%</strong>
					</li>
				</ul>
			</article>
		</section>
	);
}

export default ChartsRow;
