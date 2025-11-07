import React, { useState, useEffect, useMemo } from 'react';
import { authFetch } from '../../lib/api';
import TeamPerformance from '../main/TeamPerformance';

function TasksPage() {
	const [isExpanded, setIsExpanded] = useState(true);
	const [showAddTaskModal, setShowAddTaskModal] = useState(false);
	const [showHeaderMenu, setShowHeaderMenu] = useState(false);
	const [showTaskMenu, setShowTaskMenu] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [users, setUsers] = useState([]);
    const [loadingUsers, setLoadingUsers] = useState(false);

    const loadTasks = async () => {
        setLoading(true);
        try {
            const res = await authFetch('/api/tasks?sort=-created_at');
            const data = await res.json().catch(() => ({}));
            const list = Array.isArray(data) ? data : (Array.isArray(data?.data) ? data.data : []);
            const mapped = list.map((t, idx) => {
                const statusText = (t?.status || t?.state || 'Open').toString();
                const priorityText = (t?.priority || t?.severity || 'Medium').toString();
                const created = (t?.due_date || t?.dueDate || t?.created_at || '').toString();
                const assigneeName = t?.assigned_to_name || t?.assigned_to_user?.name || t?.assignee?.name || '—';
                const ieName = (Array.isArray(t?.assignees) && t.assignees[0]?.name) || t?.engineer?.name || assigneeName || '—';
                const ppName = t?.pair_programmer_name || t?.pairProgrammer?.name || '—';
                const saName = t?.sa?.name || t?.approver?.name || '—';
                const storyPoints = t?.story_points ?? t?.storyPoints ?? 0;
                const etaHours = t?.eta_hours ?? t?.etaHours ?? 0;
                return {
                    id: t?.id ?? idx,
                    taskName: t?.title || t?.name || 'Untitled task',
                    status: { text: statusText, color: '#6366f1' },
                    priority: { text: priorityText, color: '#ef4444' },
                    dueDate: created ? new Date(created).toLocaleString('en-US', { month: 'short', day: '2-digit' }) : '—',
                    assignee: { initials: assigneeName?.slice(0,2).toUpperCase() || 'NA', name: assigneeName, color: '#6366f1' },
                    ie: { name: ieName, initials: ieName?.slice(0,2).toUpperCase() || 'NA', color: '#8b5cf6' },
                    pp: { name: ppName, initials: ppName?.slice(0,2).toUpperCase() || 'NA', color: '#ec4899' },
                    sa: { name: saName, initials: saName?.slice(0,2).toUpperCase() || 'NA', color: '#06b6d4' },
                    storyPoints: Number(storyPoints) || 0,
                    etaHours: Number(etaHours) || 0,
                    startedAt: null
                };
            });
            setTasks(mapped);
        } catch (_) {
            setTasks([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadTasks();
    }, []);

	const sectionStyle = {
		background: '#f5f7fb',
		padding: '40px 24px',
		fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
		minHeight: '100vh',
		width: '100%',
		maxWidth: '100%',
		boxSizing: 'border-box'
	};

	const containerStyle = {
		width: '100%',
		maxWidth: '100%',
		margin: '0 auto',
		padding: '0',
		boxSizing: 'border-box'
	};

	const cardStyle = {
		background: 'white',
		borderRadius: '16px',
		boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
		padding: '32px 40px',
		marginBottom: '40px',
		width: '100%',
		maxWidth: '100%',
		boxSizing: 'border-box',
		overflowX: 'auto',
		overflowY: 'visible',
		position: 'relative'
	};

	const headerStyle = {
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'space-between',
		marginBottom: '24px',
		paddingBottom: '16px',
		borderBottom: '1px solid #e5e0db'
	};

	const headerLeftStyle = {
		display: 'flex',
		alignItems: 'center',
		gap: '8px'
	};

	const headerTextStyle = {
		fontWeight: 600,
		color: '#2c2c2c',
		fontSize: '14px'
	};

	const badgeStyle = {
		background: '#e5e0db',
		color: '#666',
		padding: '2px 8px',
		borderRadius: '4px',
		fontSize: '12px',
		fontWeight: 500
	};

	const buttonStyle = {
		background: 'none',
		border: 'none',
		cursor: 'pointer',
		color: '#999',
		fontSize: '20px',
		transition: 'all 0.2s ease',
		padding: '4px 8px',
		borderRadius: '4px'
	};

	const buttonHoverStyle = {
		...buttonStyle,
		background: '#f5f3f0',
		color: '#6366f1'
	};

	const dropdownButtonStyle = {
		background: 'none',
		border: 'none',
		cursor: 'pointer',
		color: '#999',
		transition: 'transform 0.2s ease',
		transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)',
		display: 'flex',
		alignItems: 'center'
	};

	const menuStyle = {
		position: 'absolute',
		top: '100%',
		right: '0',
		background: 'white',
		borderRadius: '8px',
		boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
		padding: '8px 0',
		minWidth: '160px',
		zIndex: 10001,
		marginTop: '8px'
	};

	const menuItemStyle = {
		padding: '10px 16px',
		cursor: 'pointer',
		fontSize: '14px',
		color: '#2c2c2c',
		transition: 'background 0.2s ease'
	};

	const modalOverlayStyle = {
		position: 'fixed',
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		background: 'rgba(0,0,0,0.5)',
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		zIndex: 2000
	};

	const modalStyle = {
		background: 'white',
		borderRadius: '16px',
		padding: '32px',
		minWidth: '500px',
		maxWidth: '90%',
		boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
		zIndex: 2001,
		position: 'relative'
	};

	const gridHeaderStyle = {
		display: 'grid',
		gridTemplateColumns: '44px 1fr 90px 90px 90px 72px 110px 120px 90px 90px 90px 100px 70px',
		gap: '16px',
		padding: '16px 12px',
		borderBottom: '2px solid #e5e0db',
		marginBottom: '12px',
		fontSize: '11px',
		fontWeight: 700,
		color: 'white',
		textTransform: 'uppercase',
		letterSpacing: '0.8px',
		background: 'linear-gradient(135deg, #4f8cff, #1e3c72)',
		borderRadius: '8px 8px 0 0',
		minWidth: '1280px'
	};

	const taskRowStyle = {
		display: 'grid',
		gridTemplateColumns: '44px 1fr 90px 90px 90px 72px 110px 120px 90px 90px 90px 100px 70px',
		gap: '16px',
		alignItems: 'center',
		padding: '16px 12px',
		borderRadius: '8px',
		background: '#ffffff',
		border: '1px solid #f0ebe5',
		transition: 'all 0.2s ease',
		marginBottom: '8px',
		boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
		position: 'relative',
		minWidth: '1280px'
	};

	const tableWrapperStyle = {
		width: '100%',
		overflowX: 'auto',
		WebkitOverflowScrolling: 'touch',
		overscrollBehaviorX: 'contain'
	};

	const checkboxStyle = {
		width: '20px',
		height: '20px',
		cursor: 'pointer',
		accentColor: '#6366f1'
	};

	const taskNameStyle = {
		color: '#2c2c2c',
		fontSize: '14px',
		fontWeight: 500,
		lineHeight: '1.5'
	};

	const plainCellTextStyle = {
		color: '#1f2937',
		fontSize: '13px',
		fontWeight: 600
	};

const statusBadgeStyle = (color) => ({
    background: 'linear-gradient(135deg, #4f8cff, #1e3c72)',
    color: 'white',
		padding: '6px 14px',
		borderRadius: '8px',
		fontSize: '12px',
    fontWeight: 800,
		textAlign: 'center',
		boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
	});

const priorityBadgeStyle = (color) => ({
    background: 'linear-gradient(135deg, #4f8cff, #1e3c72)',
    color: 'white',
		padding: '6px 14px',
		borderRadius: '8px',
		fontSize: '12px',
    fontWeight: 800,
		textAlign: 'center',
		boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
	});

	const nameStyle = {
		color: '#2c2c2c',
		fontSize: '13px',
		fontWeight: 500
	};

const storyPointsStyle = {
    background: 'linear-gradient(135deg, #4f8cff, #1e3c72)',
    color: 'white',
		padding: '6px 12px',
		borderRadius: '8px',
		fontSize: '13px',
    fontWeight: 800,
		textAlign: 'center',
    boxShadow: '0 2px 4px rgba(30,60,114,0.25)',
		display: 'inline-block',
		minWidth: '40px'
	};

const etaBadgeStyle = {
    background: 'linear-gradient(135deg, #4f8cff, #1e3c72)',
    color: 'white',
    padding: '6px 10px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 800,
    textAlign: 'center',
    minWidth: '56px',
    boxShadow: '0 2px 4px rgba(30,60,114,0.25)'
};

const timeCostBadgeStyle = {
    background: 'linear-gradient(135deg, #4f8cff, #1e3c72)',
    color: 'white',
    padding: '6px 12px',
    borderRadius: '9999px',
    fontSize: '13px',
    fontWeight: 800,
    textAlign: 'center',
    minWidth: '96px',
    boxShadow: '0 2px 6px rgba(30,60,114,0.25)'
};

	const formatDuration = (totalSeconds) => {
		const hours = Math.floor(totalSeconds / 3600);
		const minutes = Math.floor((totalSeconds % 3600) / 60);
		const seconds = Math.floor(totalSeconds % 60);
		const mm = String(minutes).padStart(2, '0');
		const ss = String(seconds).padStart(2, '0');
		return `${hours}:${mm}:${ss}`;
	};

	const TimeCostCell = ({ startedAt, isRunning }) => {
		const initial = useMemo(() => {
			if (!startedAt) return 0;
			return Math.max(0, Math.floor((Date.now() - startedAt) / 1000));
		}, [startedAt]);

		const [elapsed, setElapsed] = useState(initial);

		useEffect(() => {
			if (!isRunning || !startedAt) return;
			setElapsed(Math.max(0, Math.floor((Date.now() - startedAt) / 1000)));
			const id = setInterval(() => {
				setElapsed(Math.max(0, Math.floor((Date.now() - startedAt) / 1000)));
			}, 1000);
			return () => clearInterval(id);
		}, [isRunning, startedAt]);

		return <span style={timeCostBadgeStyle}>{formatDuration(elapsed)}</span>;
	};

	const dateStyle = {
		color: '#666',
		fontSize: '13px',
		fontWeight: 500
	};

	const assigneeContainerStyle = {
		display: 'flex',
		gap: '4px',
		alignItems: 'center'
	};

const avatarStyle = (bgColor) => ({
		width: '32px',
		height: '32px',
		borderRadius: '50%',
    background: 'linear-gradient(135deg, #4f8cff, #1e3c72)',
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		color: 'white',
    fontSize: '12px',
    fontWeight: 800,
		boxShadow: '0 2px 4px rgba(0,0,0,0.15)'
	});

	const moreCountStyle = {
		color: '#6366f1',
		fontSize: '12px',
		fontWeight: 600
	};

	const tasksContainerStyle = {
		display: 'flex',
		flexDirection: 'column',
		gap: '12px',
		position: 'relative'
	};

	const progressCardStyle = {
		background: 'white',
		borderRadius: '16px',
		boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
		padding: '32px 40px',
		width: '33%',
		maxWidth: '100%',
		boxSizing: 'border-box'
	};

	const progressHeaderStyle = {
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: '16px'
	};

	const progressBarContainerStyle = {
		height: '8px',
		background: '#e5e0db',
		borderRadius: '4px',
		overflow: 'hidden'
	};

	const progressBarStyle = {
		height: '100%',
		width: '40%',
		background: '#6366f1',
		borderRadius: '4px',
		transition: 'width 0.3s ease'
	};

	const toggleExpand = () => {
		setIsExpanded(!isExpanded);
	};

	const handleAddTask = async () => {
		console.log('Opening Add Task Modal');
		setShowAddTaskModal(true);
		// Fetch users when modal opens
		if (users.length === 0) {
			setLoadingUsers(true);
			try {
				const res = await authFetch('/api/users');
				const data = await res.json().catch(() => ({}));
				const usersList = Array.isArray(data) ? data : (Array.isArray(data?.data) ? data.data : []);
				console.log('Fetched users:', usersList.length);
				setUsers(usersList);
			} catch (error) {
				console.error('Error fetching users:', error);
				setUsers([]);
			} finally {
				setLoadingUsers(false);
			}
		}
	};

	const handleHeaderMenu = () => {
		setShowHeaderMenu(!showHeaderMenu);
	};

	const handleTaskMenu = (taskId) => {
		setShowTaskMenu(showTaskMenu === taskId ? null : taskId);
	};

	const handleDeleteTask = (taskId) => {
		setTasks(tasks.filter(task => task.id !== taskId));
		setShowTaskMenu(null);
	};

	const handleEditTask = (taskId) => {
		console.log('Edit task:', taskId);
		setShowTaskMenu(null);
	};

	const handleNewTaskSubmit = async (e) => {
		e.preventDefault();
		const formData = new FormData(e.target);
		const taskText = formData.get('task') || '';
		const ieName = formData.get('ie') || 'None';
		const ppqaName = formData.get('ppqa') || 'None';
		const statusValue = formData.get('status') || 'None';
		const typeValue = formData.get('type') || 'Task';
		const complexityValue = parseInt(formData.get('complexity')) || 0;

		// Get success message element
		const msgElement = document.getElementById('msg');
		
		// Validate required fields
		if (!taskText || !ieName || !ppqaName || ieName === 'None' || ppqaName === 'None') {
			if (msgElement) {
				msgElement.style.display = 'block';
				msgElement.style.color = 'red';
				msgElement.innerText = '❌ Please fill in all required fields!';
			}
			return;
		}

		// Show loading message
		if (msgElement) {
			msgElement.style.display = 'block';
			msgElement.style.color = '#333';
			msgElement.innerText = '⏳ Submitting...';
		}

		try {
			// Load users if not already loaded
			let usersList = users;
			if (usersList.length === 0) {
				setLoadingUsers(true);
				try {
					const res = await authFetch('/api/users');
					const data = await res.json().catch(() => ({}));
					usersList = Array.isArray(data) ? data : (Array.isArray(data?.data) ? data.data : []);
					setUsers(usersList);
				} catch (error) {
					console.error('Error fetching users:', error);
				} finally {
					setLoadingUsers(false);
				}
			}

			// Map IE and PP/QA names to user IDs
			const ieUser = usersList.find(u => {
				const userName = (u.name || '').toLowerCase().trim();
				const searchName = ieName.toLowerCase().trim();
				return userName === searchName || userName.includes(searchName) || searchName.includes(userName);
			});
			const ppqaUser = usersList.find(u => {
				const userName = (u.name || '').toLowerCase().trim();
				const searchName = ppqaName.toLowerCase().trim();
				return userName === searchName || userName.includes(searchName) || searchName.includes(userName);
			});
			
			const assigneeId = ieUser?.id || null;
			const pairProgrammerId = ppqaUser?.id || null;

			// Map status values
			let apiStatus = statusValue === 'None' ? 'New' : statusValue;
			if (apiStatus === 'ToDo') apiStatus = 'New';
			if (apiStatus === 'In Progress') apiStatus = 'In Progress';
			if (apiStatus === 'Review QA') apiStatus = 'In Progress';
			if (apiStatus === 'Done') apiStatus = 'Completed';

			// Prepare API data
			const apiData = {
				title: `${typeValue}: ${taskText.substring(0, 50)}${taskText.length > 50 ? '...' : ''}`,
				description: taskText,
				priority: 'Medium',
				status: apiStatus,
				assigned_to: assigneeId,
				assignees: assigneeId ? [assigneeId] : [],
				pair_programmer_id: pairProgrammerId,
				story_points: complexityValue,
				type: typeValue
			};

			console.log('📤 Submitting task to API:', apiData);

			// Submit to API - backend will automatically send to Google Sheets
			const response = await authFetch('/api/tasks', {
				method: 'POST',
				body: JSON.stringify(apiData)
			});

			const result = await response.json().catch(() => ({}));

			if (response.ok) {
				// Success - backend automatically sends to Google Sheets
				if (msgElement) {
					msgElement.style.color = 'green';
					msgElement.innerText = '✅ Task submitted successfully to both systems!';
				}
				
				// Reset form
				e.target.reset();
				
				// Reload tasks from API
				await loadTasks();
				
				// Close modal after 2 seconds
				setTimeout(() => {
					setShowAddTaskModal(false);
					if (msgElement) {
						msgElement.style.display = 'none';
					}
				}, 2000);
			} else {
				console.error('❌ API submission failed:', result);
				if (msgElement) {
					msgElement.style.color = 'orange';
					const details = result?.message || result?.error || JSON.stringify(result?.errors || result);
					msgElement.innerText = `⚠️ Task may have been saved to Google Sheets but failed to create in task grid. ${details ? ('Details: ' + details) : 'Please try again.'}`;
				}
			}
		} catch (error) {
			console.error('❌ Submission error:', error);
			if (msgElement) {
				msgElement.style.color = 'red';
				msgElement.innerText = `❌ Network error: ${error.message}`;
			}
		}
	};

	// Close menus when clicking outside
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (showHeaderMenu || showTaskMenu) {
				setShowHeaderMenu(false);
				setShowTaskMenu(null);
			}
		};

		if (showHeaderMenu || showTaskMenu) {
			document.addEventListener('mousedown', handleClickOutside);
		}

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [showHeaderMenu, showTaskMenu]);

	return (
		<main className="main" style={{ padding: 0, margin: 0, width: '100%', maxWidth: '100%' }}>
			<section style={sectionStyle}>
				<div style={containerStyle}>
					{/* Task List Container */}
					<div style={cardStyle}>
						{/* Header */}
						<div style={headerStyle}>
							<div style={headerLeftStyle}>
								<button 
									onClick={toggleExpand}
									style={dropdownButtonStyle}
									onMouseEnter={(e) => {
										e.currentTarget.style.color = '#6366f1';
									}}
									onMouseLeave={(e) => {
										e.currentTarget.style.color = '#999';
									}}
								>
									<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
										<path d="M7 8L10 11L13 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
									</svg>
								</button>
								<span style={headerTextStyle}>Task Management</span>
								<span style={badgeStyle}>{tasks.length}</span>
							</div>
							<div style={{ display: 'flex', gap: '8px', position: 'relative' }}>
								<button 
									onClick={handleAddTask}
									style={{
										background: 'linear-gradient(135deg, #4f8cff, #1e3c72)',
										color: 'white',
										border: 'none',
										padding: '10px 20px',
										borderRadius: '8px',
										fontSize: '14px',
										fontWeight: 600,
										cursor: 'pointer',
										transition: 'all 0.2s ease',
										boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
										display: 'flex',
										alignItems: 'center',
										gap: '8px'
									}}
									onMouseEnter={(e) => {
										e.currentTarget.style.boxShadow = '0 4px 8px rgba(79, 140, 255, 0.3)';
										e.currentTarget.style.transform = 'translateY(-1px)';
									}}
									onMouseLeave={(e) => {
										e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
										e.currentTarget.style.transform = 'translateY(0)';
									}}
									title="Add New Task"
								>
									<span>Add New Task</span>
								</button>
								<div style={{ position: 'relative', zIndex: 10001 }}>
									<button 
										onClick={handleHeaderMenu}
										style={buttonStyle}
										onMouseEnter={(e) => {
											Object.assign(e.currentTarget.style, buttonHoverStyle);
										}}
										onMouseLeave={(e) => {
											Object.assign(e.currentTarget.style, buttonStyle);
										}}
										title="Menu"
									>
										⋯
									</button>
									{showHeaderMenu && (
										<div style={menuStyle} onClick={(e) => e.stopPropagation()}>
											<div 
												style={menuItemStyle}
												onMouseEnter={(e) => e.currentTarget.style.background = '#faf8f6'}
												onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
												onClick={() => {
													console.log('Export tasks');
													setShowHeaderMenu(false);
												}}
											>
												Export Tasks
											</div>
											<div 
												style={menuItemStyle}
												onMouseEnter={(e) => e.currentTarget.style.background = '#faf8f6'}
												onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
												onClick={() => {
													console.log('Filter tasks');
													setShowHeaderMenu(false);
												}}
											>
												Filter Tasks
											</div>
											<div 
												style={menuItemStyle}
												onMouseEnter={(e) => e.currentTarget.style.background = '#faf8f6'}
												onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
												onClick={() => {
													console.log('Settings');
													setShowHeaderMenu(false);
												}}
											>
												Settings
											</div>
										</div>
									)}
								</div>
							</div>
						</div>

		{/* Table (Header + Rows share the same scroll container) */}
		<div style={{ ...tableWrapperStyle }}>
			<div style={gridHeaderStyle}>
				<div></div>
				<div>Task name</div>
				<div>Status</div>
				<div>Priority</div>
				<div>Due date</div>
				<div>ETA (hrs)</div>
				<div>Time Cost</div>
				<div>Assignee</div>
				<div>IE</div>
				<div>PP</div>
				<div>SA</div>
				<div>Story Points</div>
				<div>Tags</div>
			</div>

			{/* Task Rows */}
			{isExpanded && (
				<div style={tasksContainerStyle}>
								{tasks.map((task) => (
									<div 
										key={task.id} 
										style={{
											...taskRowStyle,
											zIndex: showTaskMenu === task.id ? 10000 : 'auto'
										}}
										onMouseEnter={(e) => {
											e.currentTarget.style.background = '#faf8f6';
											e.currentTarget.style.borderColor = '#e5e0db';
											e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.06)';
											e.currentTarget.style.transform = 'translateY(-1px)';
										}}
										onMouseLeave={(e) => {
											e.currentTarget.style.background = '#ffffff';
											e.currentTarget.style.borderColor = '#f0ebe5';
											e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)';
											e.currentTarget.style.transform = 'translateY(0)';
										}}
									>
										<input type="checkbox" style={checkboxStyle} />
										<div style={taskNameStyle}>{task.taskName}</div>
						<span style={plainCellTextStyle}>{task.status.text}</span>
						<span style={plainCellTextStyle}>{task.priority.text}</span>
						<span style={dateStyle}>{task.dueDate}</span>
						<span style={plainCellTextStyle}>{task.etaHours}h</span>
						<TimeCostCell startedAt={task.startedAt} isRunning={task.status.text === 'In Progress'} />
						<div style={assigneeContainerStyle}>
							<span style={nameStyle}>{task.assignee.name}</span>
						</div>
						<div style={assigneeContainerStyle}>
							<span style={nameStyle}>{task.ie.name}</span>
						</div>
						<div style={assigneeContainerStyle}>
							<span style={nameStyle}>{task.pp.name}</span>
						</div>
						<div style={assigneeContainerStyle}>
							<span style={nameStyle}>{task.sa.name}</span>
						</div>
										<div>
											<span style={storyPointsStyle}>{task.storyPoints}</span>
										</div>
										<div style={{ position: 'relative', zIndex: 10001 }}>
											<button 
												onClick={() => handleTaskMenu(task.id)}
												style={buttonStyle}
												onMouseEnter={(e) => {
													Object.assign(e.currentTarget.style, buttonHoverStyle);
												}}
												onMouseLeave={(e) => {
													Object.assign(e.currentTarget.style, buttonStyle);
												}}
												title="Task Options"
											>
												⋯
											</button>
											{showTaskMenu === task.id && (
												<div style={menuStyle} onClick={(e) => e.stopPropagation()}>
													<div 
														style={menuItemStyle}
														onMouseEnter={(e) => e.currentTarget.style.background = '#faf8f6'}
														onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
														onClick={() => handleEditTask(task.id)}
													>
														Edit Task
													</div>
													<div 
														style={menuItemStyle}
														onMouseEnter={(e) => e.currentTarget.style.background = '#faf8f6'}
														onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
														onClick={() => {
															console.log('Duplicate task:', task.id);
															setShowTaskMenu(null);
														}}
													>
														Duplicate
													</div>
													<div 
														style={{ ...menuItemStyle, color: '#ef4444' }}
														onMouseEnter={(e) => e.currentTarget.style.background = '#fee2e2'}
														onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
														onClick={() => {
															if (window.confirm('Are you sure you want to delete this task?')) {
																handleDeleteTask(task.id);
															}
														}}
													>
													Delete Task
												</div>
											</div>
										)}
									</div>
								</div>
						))}
						</div>
					)}
				</div>

				{/* Close Task List Container card */}
			</div>

				{/* Task Progress Bar */}
					<div style={progressCardStyle}>
						<div style={progressHeaderStyle}>
							<span style={headerTextStyle}>Task Progress</span>
							<span style={{ color: '#666', fontWeight: 600, fontSize: '14px' }}>40%</span>
						</div>
						<div style={progressBarContainerStyle}>
							<div style={progressBarStyle}></div>
						</div>
					</div>

					{/* Team Performance Section */}
					<TeamPerformance />
				</div>
			</section>

			{/* Add Task Modal - Updated with all required fields */}
			{showAddTaskModal && (
				<div key="add-task-modal" style={modalOverlayStyle} onClick={() => setShowAddTaskModal(false)}>
					<div style={modalStyle} onClick={(e) => e.stopPropagation()}>
						<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
							<h2 style={{ margin: 0, color: '#2c2c2c', fontSize: '24px', fontWeight: 600 }}>
								Create New Task
							</h2>
							<button
								type="button"
								onClick={() => setShowAddTaskModal(false)}
								style={{
									background: 'none',
									border: 'none',
									fontSize: '24px',
									color: '#999',
									cursor: 'pointer',
									padding: '4px 8px',
									lineHeight: '1',
									transition: 'color 0.2s ease'
								}}
								onMouseEnter={(e) => {
									e.currentTarget.style.color = '#333';
								}}
								onMouseLeave={(e) => {
									e.currentTarget.style.color = '#999';
								}}
							>
								×
							</button>
						</div>
						<form id="taskForm" onSubmit={handleNewTaskSubmit}>
							{/* Type */}
							<div className="detail-section" style={{ marginBottom: '20px' }}>
								<label className="detail-label" htmlFor="type" style={{ display: 'block', marginBottom: '8px', color: '#666', fontSize: '14px', fontWeight: 500 }}>
									Type
								</label>
								<select
									id="type"
									name="type"
									className="modal-select"
									required
									style={{
										width: '100%',
										padding: '12px',
										border: '1px solid #e5e0db',
										borderRadius: '8px',
										fontSize: '14px',
										fontFamily: 'inherit',
										boxSizing: 'border-box',
										background: 'white',
										appearance: 'none',
										backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'12\' height=\'8\' viewBox=\'0 0 12 8\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M1 1L6 6L11 1\' stroke=\'%23666\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E")',
										backgroundRepeat: 'no-repeat',
										backgroundPosition: 'right 12px center',
										paddingRight: '36px'
									}}
								>
									<option value="">Select Type</option>
									<option value="Task">Task</option>
									<option value="Story">Story</option>
									<option value="Bug">Bug</option>
								</select>
							</div>

							{/* Task */}
							<div className="detail-section" style={{ marginBottom: '20px' }}>
								<label className="detail-label" htmlFor="task" style={{ display: 'block', marginBottom: '8px', color: '#666', fontSize: '14px', fontWeight: 500 }}>
									TASK
								</label>
								<textarea
									id="task"
									name="task"
									className="modal-textarea"
									required
									rows={4}
									style={{
										width: '100%',
										padding: '12px',
										border: '1px solid #e5e0db',
										borderRadius: '8px',
										fontSize: '14px',
										fontFamily: 'inherit',
										boxSizing: 'border-box',
										resize: 'vertical',
										minHeight: '80px'
									}}
									placeholder="Enter task description..."
								/>
							</div>

							{/* Implementation Engineer */}
							<div className="detail-section" style={{ marginBottom: '20px' }}>
								<label className="detail-label" htmlFor="ie" style={{ display: 'block', marginBottom: '8px', color: '#666', fontSize: '14px', fontWeight: 500 }}>
									Implementation Eng. (IE)
								</label>
								<select
									id="ie"
									name="ie"
									className="modal-select"
									required
									style={{
										width: '100%',
										padding: '12px',
										border: '1px solid #e5e0db',
										borderRadius: '8px',
										fontSize: '14px',
										fontFamily: 'inherit',
										boxSizing: 'border-box',
										background: 'white',
										appearance: 'none',
										backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'12\' height=\'8\' viewBox=\'0 0 12 8\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M1 1L6 6L11 1\' stroke=\'%23666\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E")',
										backgroundRepeat: 'no-repeat',
										backgroundPosition: 'right 12px center',
										paddingRight: '36px'
									}}
								>
									<option value="">Select IE</option>
									<option value="Yasir">Yasir</option>
									<option value="Bilal">Bilal</option>
									<option value="Maaz">Maaz</option>
									<option value="Hasaan">Hasaan</option>
									<option value="Zulqarnain">Zulqarnain</option>
									<option value="Aniqa">Aniqa</option>
									<option value="None">None</option>
								</select>
							</div>

							{/* Pair Prog / QA */}
							<div className="detail-section" style={{ marginBottom: '20px' }}>
								<label className="detail-label" htmlFor="ppqa" style={{ display: 'block', marginBottom: '8px', color: '#666', fontSize: '14px', fontWeight: 500 }}>
									Pair Prog.+Test Unit (PP/QA)
								</label>
								<select
									id="ppqa"
									name="ppqa"
									className="modal-select"
									required
									style={{
										width: '100%',
										padding: '12px',
										border: '1px solid #e5e0db',
										borderRadius: '8px',
										fontSize: '14px',
										fontFamily: 'inherit',
										boxSizing: 'border-box',
										background: 'white',
										appearance: 'none',
										backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'12\' height=\'8\' viewBox=\'0 0 12 8\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M1 1L6 6L11 1\' stroke=\'%23666\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E")',
										backgroundRepeat: 'no-repeat',
										backgroundPosition: 'right 12px center',
										paddingRight: '36px'
									}}
								>
									<option value="">Select PP/QA</option>
									<option value="Yasir">Yasir</option>
									<option value="Bilal">Bilal</option>
									<option value="Maaz">Maaz</option>
									<option value="Hasaan">Hasaan</option>
									<option value="Zulqarnain">Zulqarnain</option>
									<option value="Aniqa">Aniqa</option>
									<option value="None">None</option>
								</select>
							</div>

							{/* Complexity */}
							<div className="detail-section" style={{ marginBottom: '20px' }}>
								<label className="detail-label" htmlFor="complexity" style={{ display: 'block', marginBottom: '8px', color: '#666', fontSize: '14px', fontWeight: 500 }}>
									Complexity
								</label>
								<select
									id="complexity"
									name="complexity"
									className="modal-select"
									style={{
										width: '100%',
										padding: '12px',
										border: '1px solid #e5e0db',
										borderRadius: '8px',
										fontSize: '14px',
										fontFamily: 'inherit',
										boxSizing: 'border-box',
										background: 'white',
										appearance: 'none',
										backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'12\' height=\'8\' viewBox=\'0 0 12 8\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M1 1L6 6L11 1\' stroke=\'%23666\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E")',
										backgroundRepeat: 'no-repeat',
										backgroundPosition: 'right 12px center',
										paddingRight: '36px'
									}}
								>
									<option value="">Select Complexity</option>
									<option value="0">0</option>
									<option value="1">1</option>
									<option value="2">2</option>
									<option value="3">3</option>
								</select>
							</div>

							{/* Status */}
							<div className="detail-section" style={{ marginBottom: '20px' }}>
								<label className="detail-label" htmlFor="status" style={{ display: 'block', marginBottom: '8px', color: '#666', fontSize: '14px', fontWeight: 500 }}>
									Status
								</label>
								<select
									id="status"
									name="status"
									className="modal-select"
									style={{
										width: '100%',
										padding: '12px',
										border: '1px solid #e5e0db',
										borderRadius: '8px',
										fontSize: '14px',
										fontFamily: 'inherit',
										boxSizing: 'border-box',
										background: 'white',
										appearance: 'none',
										backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'12\' height=\'8\' viewBox=\'0 0 12 8\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M1 1L6 6L11 1\' stroke=\'%23666\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E")',
										backgroundRepeat: 'no-repeat',
										backgroundPosition: 'right 12px center',
										paddingRight: '36px'
									}}
								>
									<option value="">Select Status</option>
									<option value="None">None</option>
									<option value="ToDo">ToDo</option>
									<option value="In Progress">In Progress</option>
									<option value="Review QA">Review QA</option>
									<option value="Done">Done</option>
								</select>
							</div>

							<div id="msg" className="success" style={{ color: 'green', display: 'none' }}>
								✅ Task submitted successfully!
							</div>

							<button
								type="submit"
								className="submit-btn"
								style={{
									background: '#007bff',
									color: 'white',
									padding: '10px 20px',
									border: 'none',
									borderRadius: '4px',
									cursor: 'pointer',
									marginTop: '15px',
									fontSize: '14px',
									fontWeight: 600
								}}
							>
								Submit Task
							</button>
						</form>
					</div>
				</div>
			)}
		</main>
	);
}

export default TasksPage;
