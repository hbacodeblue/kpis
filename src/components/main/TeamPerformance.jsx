import React from 'react';

function TeamPerformance() {
	const PRIMARY_GRADIENT = 'linear-gradient(135deg, #4f8cff, #1e3c72)';
	const PRIMARY_SHADOW = '0 4px 12px rgba(30, 60, 114, 0.25)';
	const teamMembers = [
		{
			id: 1,
			name: 'Maaz',
			title: 'Frontend Developer',
			initial: 'M',
			avatarGradient: PRIMARY_GRADIENT,
			status: 'working',
			activeTasks: 8,
			completedTasks: 12,
			currentTask: 'Build Authentication UI Components',
			workingTime: { hours: 4, minutes: 32 },
			buttonGradient: PRIMARY_GRADIENT,
			buttonShadow: PRIMARY_SHADOW
		},
		{
			id: 2,
			name: 'Hasaa',
			title: 'Backend Developer',
			initial: 'H',
			avatarGradient: PRIMARY_GRADIENT,
			status: 'done',
			activeTasks: 5,
			completedTasks: 18,
			currentTask: 'Optimize Database Queries',
			workingTime: { hours: 6, minutes: 15 },
			buttonGradient: PRIMARY_GRADIENT,
			buttonShadow: PRIMARY_SHADOW
		},
		{
			id: 3,
			name: 'Saad',
			title: 'Full Stack Developer',
			initial: 'S',
			avatarGradient: PRIMARY_GRADIENT,
			status: 'idle',
			activeTasks: 6,
			completedTasks: 15,
			currentTask: 'API Integration & Testing',
			workingTime: { hours: 3, minutes: 45 },
			buttonGradient: PRIMARY_GRADIENT,
			buttonShadow: PRIMARY_SHADOW
		},
		{
			id: 4,
			name: 'Yasir',
			title: 'QA Engineer',
			initial: 'Y',
			avatarGradient: PRIMARY_GRADIENT,
			status: 'working',
			activeTasks: 10,
			completedTasks: 22,
			currentTask: 'End-to-End Testing Suite',
			workingTime: { hours: 5, minutes: 20 },
			buttonGradient: PRIMARY_GRADIENT,
			buttonShadow: PRIMARY_SHADOW
		}
	];

	const sectionHeaderStyle = {
		marginBottom: '2.5rem'
	};

	const sectionTitleStyle = {
		fontSize: '2rem',
		color: '#1a1a2e',
		fontWeight: 700,
		marginBottom: '0.5rem',
		fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
	};

	const sectionSubtitleStyle = {
		color: '#8b8b9f',
		fontSize: '0.95rem',
		fontWeight: 400,
		fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
	};

	const teamGridStyle = {
		display: 'grid',
		gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
		gap: '1.5rem',
		marginBottom: '3rem'
	};

	const teamCardStyle = {
		background: 'white',
		borderRadius: '20px',
		padding: '1.75rem',
		boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
		border: '1px solid rgba(0, 0, 0, 0.04)',
		transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
		position: 'relative',
		overflow: 'hidden'
	};

	const cardHeaderStyle = {
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'space-between',
		marginBottom: '1.5rem',
		paddingBottom: '1.5rem',
		borderBottom: '1px solid #f0f0f0'
	};

	const userInfoStyle = {
		display: 'flex',
		alignItems: 'center',
		gap: '1rem'
	};

	const userAvatarStyle = (gradient) => ({
		width: '48px',
		height: '48px',
		borderRadius: '50%',
		background: gradient,
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		color: 'white',
		fontWeight: 700,
		fontSize: '1.1rem',
		boxShadow: '0 2px 8px rgba(102, 126, 234, 0.3)'
	});

	const userNameStyle = {
		fontSize: '1.1rem',
		fontWeight: 600,
		color: '#1a1a2e',
		fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
	};

	const userTitleStyle = {
		fontSize: '0.8rem',
		color: '#8b8b9f',
		fontWeight: 500,
		fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
	};

const statusBadgeStyle = (status) => {
    const base = {
        width: '37px',
        height: '37px',
        borderRadius: '50%',
        display: 'inline-block',
        background: PRIMARY_GRADIENT,
        boxShadow: '0 0 12px rgba(30, 60, 114, 0.35)'
    };
    if (status === 'working') {
        return { ...base, animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' };
    }
    return base;
};

	const statsGridStyle = {
		display: 'grid',
		gridTemplateColumns: '1fr 1fr',
		gap: '1rem',
		marginBottom: '1.5rem'
	};

const statBoxStyle = {
    background: '#ffffff',
    borderRadius: '14px',
    padding: '1rem',
    textAlign: 'center',
    border: '1px solid rgba(30, 60, 114, 0.08)'
};

const statValueStyle = {
    fontSize: '1.8rem',
    fontWeight: 800,
    color: '#1e3c72',
    marginBottom: '0.3rem',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
};

	const statLabelStyle = {
		fontSize: '0.8rem',
		color: '#8b8b9f',
		fontWeight: 600,
		textTransform: 'uppercase',
		letterSpacing: '0.5px',
		fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
	};

const currentTaskStyle = {
    borderRadius: '14px',
    padding: '1.25rem',
    border: '1px solid rgba(30, 60, 114, 0.08)',
    marginBottom: '1.5rem'
};

	const currentTaskLabelStyle = {
		fontSize: '0.75rem',
		color: '#8b8b9f',
		fontWeight: 700,
		textTransform: 'uppercase',
		letterSpacing: '0.5px',
		marginBottom: '0.5rem',
		fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
	};

	const currentTaskNameStyle = {
		fontSize: '1rem',
		fontWeight: 600,
		color: '#1a1a2e',
		marginBottom: '0.75rem',
		lineHeight: 1.4,
		fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
	};

	const workingTimeStyle = {
		display: 'flex',
		alignItems: 'center',
		gap: '0.5rem',
		fontSize: '0.9rem',
		color: '#666',
		fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
	};

const timeIconStyle = {
    width: '16px',
    height: '16px',
    background: PRIMARY_GRADIENT,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontSize: '0.7rem'
};

const actionButtonStyle = () => ({
		width: '100%',
		padding: '0.75rem',
		border: 'none',
		borderRadius: '10px',
    background: PRIMARY_GRADIENT,
		color: 'white',
    fontWeight: 800,
		fontSize: '0.9rem',
		cursor: 'pointer',
		transition: 'all 0.3s ease',
    boxShadow: PRIMARY_SHADOW,
		fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
	});

	return (
		<section style={{ width: '100%', marginTop: '40px' }}>
			<style>
				{`
					@keyframes pulse {
						0%, 100% {
							opacity: 1;
							box-shadow: 0 0 12px rgba(74, 222, 128, 0.4);
						}
						50% {
							opacity: 0.8;
							box-shadow: 0 0 20px rgba(74, 222, 128, 0.6);
						}
					}
				`}
			</style>
			<div style={sectionHeaderStyle}>
				<h2 style={sectionTitleStyle}>Team Performance</h2>
				<p style={sectionSubtitleStyle}>Real-time status and productivity tracking for team members</p>
			</div>

			<div style={teamGridStyle}>
				{teamMembers.map((member) => (
					<div 
						key={member.id} 
						style={teamCardStyle}
						onMouseEnter={(e) => {
							e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.1)';
							e.currentTarget.style.transform = 'translateY(-2px)';
						}}
						onMouseLeave={(e) => {
							e.currentTarget.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.06)';
							e.currentTarget.style.transform = 'translateY(0)';
						}}
					>
						<div style={cardHeaderStyle}>
							<div style={userInfoStyle}>
								<div style={userAvatarStyle(member.avatarGradient)}>{member.initial}</div>
								<div>
									<div style={userNameStyle}>{member.name}</div>
									<div style={userTitleStyle}>{member.title}</div>
								</div>
							</div>
							<div 
								style={statusBadgeStyle(member.status)} 
								title={member.status === 'working' ? 'Currently Working' : member.status === 'done' ? 'Completed' : 'Idle'}
							></div>
						</div>

						<div style={statsGridStyle}>
							<div style={statBoxStyle}>
								<div style={statValueStyle}>{member.activeTasks}</div>
								<div style={statLabelStyle}>Active Tasks</div>
							</div>
							<div style={statBoxStyle}>
								<div style={statValueStyle}>{member.completedTasks}</div>
								<div style={statLabelStyle}>Completed</div>
							</div>
						</div>

						<div style={currentTaskStyle}>
							<div style={currentTaskLabelStyle}>Currently Working On</div>
							<div style={currentTaskNameStyle}>{member.currentTask}</div>
							<div style={workingTimeStyle}>
								<div style={timeIconStyle}>⏱</div>
								<span>Working for {member.workingTime.hours} hours {member.workingTime.minutes.toString().padStart(2, '0')} minutes</span>
							</div>
						</div>

						<button 
						style={actionButtonStyle()}
							onMouseEnter={(e) => {
							e.currentTarget.style.transform = 'translateY(-2px)';
							e.currentTarget.style.boxShadow = '0 6px 16px rgba(30, 60, 114, 0.35)';
							}}
							onMouseLeave={(e) => {
							e.currentTarget.style.transform = 'translateY(0)';
							e.currentTarget.style.boxShadow = PRIMARY_SHADOW;
							}}
							onClick={() => {
								alert(`Viewing details for ${member.name}`);
							}}
						>
							View Details
						</button>
					</div>
				))}
			</div>
		</section>
	);
}

export default TeamPerformance;

