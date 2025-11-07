import React, { useEffect, useRef } from 'react';

function Charts() {
	const chartLineRef = useRef(null);
	const chartBarRef = useRef(null);
	const chartHistogramRef = useRef(null);
	const chartsInitialized = useRef(false);
	const chartInstancesRef = useRef({ line: null, bar: null, histogram: null });

	useEffect(() => {
		if (chartsInitialized.current) return;

		function loadScript(src, cb) {
			if (window.Chart) {
				return cb();
			}
			// Check if script is already being loaded
			const existingScript = document.querySelector(`script[src="${src}"]`);
			if (existingScript) {
				existingScript.addEventListener('load', cb);
				return;
			}
			const s = document.createElement('script');
			s.src = src;
			s.onload = cb;
			s.onerror = () => console.error('Failed to load Chart.js');
			document.head.appendChild(s);
		}

		function initializeCharts() {
			if (!window.Chart) {
				console.error('Chart.js not loaded');
				return;
			}

			const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
			const data1 = [22, 28, 25, 32, 30, 36, 40];
			const data2 = [50, 50, 300, 250, 500, 250, 400, 200, 500]; // April to December data
			const data3 = [5, 8, 7, 10, 15, 13, 20];

			function gradient(ctx, color1, color2) {
				const g = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
				g.addColorStop(0, color1);
				g.addColorStop(1, color2);
				return g;
			}

			function makeChart(canvasRef, type, data, color1, color2, options = {}) {
				if (!canvasRef.current) {
					console.error('Canvas ref not available');
					return null;
				}
				const canvas = canvasRef.current;
				const ctx = canvas.getContext('2d');
				if (!ctx) {
					console.error('Could not get canvas context');
					return null;
				}
				const grad = gradient(ctx, color1, color2);

				const config = {
					type,
					data: {
						labels: options.labels || labels,
						datasets: [{
							label: options.label || 'Weekly Data',
							data,
							backgroundColor: options.noFill ? 'transparent' : grad,
							borderColor: options.borderColor || 'rgba(255,255,255,0.95)',
							borderWidth: options.borderWidth || 2,
							fill: options.fill !== undefined ? options.fill : true,
							tension: options.tension || 0.35,
							pointRadius: options.pointRadius || 4,
							pointBackgroundColor: options.pointBackgroundColor || 'rgba(255,255,255,0.95)',
							pointBorderColor: options.pointBorderColor || 'rgba(255,255,255,0.95)',
							pointHoverRadius: options.pointHoverRadius || 5
						}]
					},
					options: {
						maintainAspectRatio: false,
						responsive: true,
						plugins: {
							legend: { display: false },
							tooltip: {
								backgroundColor: options.tooltipBg || 'rgba(0,0,0,0.75)',
								titleColor: '#fff',
								bodyColor: '#fff',
								callbacks: options.tooltipCallback ? {
									title: options.tooltipCallback.title,
									label: options.tooltipCallback.label
								} : undefined
							}
						},
						scales: {
							x: {
								grid: { 
									display: options.gridDisplay !== false,
									color: options.gridColor || 'rgba(255,255,255,0.1)',
									borderDash: options.gridDash || [4, 4]
								},
								ticks: { color: 'rgba(255,255,255,0.9)' }
							},
							y: {
								grid: {
									color: options.gridColor || 'rgba(255,255,255,0.1)',
									borderDash: options.gridDash || [4, 4]
								},
								ticks: {
									color: 'rgba(255,255,255,0.8)',
									callback: options.yAxisCallback || ((val) => val + 'k')
								},
								max: options.yMax || undefined,
								stepSize: options.yStepSize || undefined
							}
						}
					}
				};
				try {
					return new window.Chart(ctx, config);
				} catch (error) {
					console.error('Error creating chart:', error);
					return null;
				}
			}

			// Initialize charts after ensuring canvas elements are rendered
			const initCharts = () => {
				if (chartLineRef.current) {
					chartInstancesRef.current.line = makeChart(chartLineRef, 'line', data1, 'rgba(255,255,255,0.5)', 'rgba(255,255,255,0.05)');
				}
				if (chartBarRef.current) {
					// Second chart - line chart with months Apr-Dec
					const monthLabels = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
					chartInstancesRef.current.bar = makeChart(chartBarRef, 'line', data2, 'rgba(255,255,255,0.5)', 'rgba(255,255,255,0.05)', {
						labels: monthLabels,
						label: 'Desktop apps',
						fill: false,
						noFill: true,
						borderColor: 'rgba(255,255,255,0.95)',
						borderWidth: 2,
						tension: 0.35,
						pointRadius: 4,
						pointBackgroundColor: 'rgba(255,255,255,0.95)',
						pointBorderColor: 'rgba(255,255,255,0.95)',
						gridColor: 'rgba(255,255,255,0.15)',
						yAxisCallback: (val) => val.toString(),
						yMax: 600,
						yStepSize: 200,
						tooltipCallback: {
							title: (tooltipItems) => tooltipItems[0].label,
							label: (context) => `Desktop apps: ${context.parsed.y}`
						}
					});
				}
				if (chartHistogramRef.current) {
					chartInstancesRef.current.histogram = makeChart(chartHistogramRef, 'bar', data3, 'rgba(255,255,255,0.8)', 'rgba(255,255,255,0.2)');
				}
				chartsInitialized.current = true;
			};

			// Try immediate initialization, then with delay if needed
			if (chartLineRef.current && chartBarRef.current && chartHistogramRef.current) {
				initCharts();
			} else {
				setTimeout(initCharts, 200);
			}
		}

		loadScript('https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js', initializeCharts);

		// Handle window resize for responsive charts
		const handleResize = () => {
			if (chartInstancesRef.current.line) chartInstancesRef.current.line.resize();
			if (chartInstancesRef.current.bar) chartInstancesRef.current.bar.resize();
			if (chartInstancesRef.current.histogram) chartInstancesRef.current.histogram.resize();
		};

		window.addEventListener('resize', handleResize);

		return () => {
			// Cleanup charts if component unmounts
			chartsInitialized.current = false;
			window.removeEventListener('resize', handleResize);
			// Destroy chart instances
			if (chartInstancesRef.current.line) chartInstancesRef.current.line.destroy();
			if (chartInstancesRef.current.bar) chartInstancesRef.current.bar.destroy();
			if (chartInstancesRef.current.histogram) chartInstancesRef.current.histogram.destroy();
		};
	}, []);

	const chartSectionStyle = {
		WebkitFontSmoothing: 'antialiased',
		fontSize: '1.25rem',
		fontWeight: 400,
		lineHeight: 1.625,
		boxSizing: 'border-box',
		padding: '16px 4px',
		height: '12.5rem',
		minHeight: '12.5rem',
		borderRadius: '0.5rem',
		boxShadow: 'rgba(0,0,0,0.14) 0 0.25rem 1.25rem 0, rgba(0,187,212,0.4) 0 0.4375rem 0.625rem -0.3125rem',
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		width: '100%',
		maxWidth: '100%',
		minWidth: 0
	};

	const lineChartStyle = {
		...chartSectionStyle,
		background: 'linear-gradient(195deg, rgb(73,163,241), rgb(26,115,232))',
		color: 'rgb(52,71,103)'
	};

	const barChartStyle = {
		WebkitFontSmoothing: 'antialiased',
		textSizeAdjust: '100%',
		fontSize: '1.25rem',
		fontWeight: 400,
		lineHeight: 1.625,
		letterSpacing: '0.00938em',
		overflowWrap: 'break-word',
		boxSizing: 'border-box',
		padding: '16px 4px',
		height: '12.5rem',
		minHeight: '12.5rem',
		opacity: 1,
		background: 'linear-gradient(195deg, rgb(66, 66, 74), rgb(25, 25, 25))',
		color: 'rgb(52, 71, 103)',
		borderRadius: '0.5rem',
		boxShadow: 'rgba(0, 0, 0, 0.14) 0rem 0.25rem 1.25rem 0rem, rgba(64, 64, 64, 0.4) 0rem 0.4375rem 0.625rem -0.3125rem',
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		width: '100%',
		maxWidth: '100%',
		minWidth: 0
	};

	const histogramChartStyle = {
		...chartSectionStyle,
		background: 'linear-gradient(135deg, #4f8cff, #1e3c72)',
		color: 'rgb(52,71,103)'
	};

	const canvasContainerStyle = {
		width: '100%',
		maxWidth: '100%'
	};

	const canvasStyle = {
		display: 'block',
		boxSizing: 'border-box',
		height: '168px',
		width: '100%',
		maxWidth: '100%'
	};

	return (
		<section className="charts-section" style={{ 
			marginTop: '24px', 
			display: 'grid', 
			gridTemplateColumns: 'repeat(3, 1fr)', 
			gap: '24px', 
			width: '100%',
			maxWidth: '100%',
			boxSizing: 'border-box'
		}}>
			{/* Line Chart */}
			<section aria-label="Line Chart" style={lineChartStyle}>
				<div style={canvasContainerStyle}>
					<canvas ref={chartLineRef} id="chartLine" height="168" width="389" role="img" style={canvasStyle}></canvas>
				</div>
			</section>

			{/* Bar Chart */}
			<section aria-label="Bar Chart" style={barChartStyle}>
				<div style={{ width: '100%', maxWidth: '100%' }}>
					<canvas 
						ref={chartBarRef} 
						id="chartBar" 
						height="168" 
						width="389" 
						data-testid="canvas"
						role="img" 
						style={{
							display: 'block',
							boxSizing: 'border-box',
							height: '168px',
							width: '100%',
							maxWidth: '100%'
						}}
					></canvas>
				</div>
			</section>

			{/* Histogram Chart */}
			<section aria-label="Histogram Chart" style={histogramChartStyle}>
				<div style={canvasContainerStyle}>
					<canvas ref={chartHistogramRef} id="chartHistogram" height="168" width="389" role="img" style={canvasStyle}></canvas>
				</div>
			</section>
		</section>
	);
}

export default Charts;
