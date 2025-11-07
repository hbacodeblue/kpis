import React, { useEffect } from 'react';

function ManageTasksPage() {
	useEffect(() => {
		const board = document.getElementById('board-droppable');
		if (!board) return;

		let dragged = null;

		// Enable drag & drop for cards
		const handleDragStart = (e) => {
			const card = e.target.closest('.card');
			if (!card) return;
			dragged = card;
			card.classList.add('dragging');
			try {
				e.dataTransfer.setData('text/plain', card.dataset.id || '');
			} catch (e) {}
			e.dataTransfer.effectAllowed = 'move';
		};

		const handleDragEnd = (e) => {
			if (dragged) dragged.classList.remove('dragging');
			dragged = null;
		};

		const handleDragOver = (e) => {
			if (!dragged) return;
			e.preventDefault();
			e.dataTransfer.dropEffect = 'move';
			const dz = e.target.closest('.dropzone');
			if (!dz) return;
			const afterElement = getDragAfterElement(dz, e.clientY);
			if (afterElement == null) {
				dz.appendChild(dragged);
			} else {
				dz.insertBefore(dragged, afterElement);
			}
		};

		const handleDrop = (e) => {
			e.preventDefault();
			const dz = e.target.closest('.dropzone');
			if (dz && dragged) {
				dz.appendChild(dragged);
				dragged.classList.remove('dragging');
				flash(dragged);
			}
			dragged = null;
		};

		const handleKeyDown = (e) => {
			const card = e.target.closest('.card');
			if (!card) return;
			if (e.key === ' ' || e.key === 'Enter') {
				e.preventDefault();
				if (!card.classList.contains('dragging')) {
					dragged = card;
					card.classList.add('dragging');
					card.style.outline = '3px dashed rgba(45,139,229,.35)';
				} else {
					const dz = card.closest('.column').querySelector('.dropzone');
					if (dz) dz.appendChild(card);
					card.classList.remove('dragging');
					card.style.outline = '';
					dragged = null;
					flash(card);
				}
			}
		};

		function getDragAfterElement(container, y) {
			const draggableElements = [...container.querySelectorAll('.card:not(.dragging)')];
			if (draggableElements.length === 0) return null;
			let closest = null;
			let closestOffset = Number.NEGATIVE_INFINITY;
			for (const el of draggableElements) {
				const box = el.getBoundingClientRect();
				const offset = y - box.top - box.height / 2;
				if (offset < 0 && offset > closestOffset) {
					closestOffset = offset;
					closest = el;
				}
			}
			return closest;
		}

		function flash(el) {
			el.style.transition = 'background .25s ease';
			const orig = el.style.background;
			el.style.background = '#fffbe6';
			setTimeout(() => (el.style.background = orig), 260);
		}

		// Add button behavior
		const handleAddClick = (e) => {
			const col = e.target.closest('.column');
			const dz = col.querySelector('.dropzone');
			const id = 'card-' + Math.random().toString(36).slice(2, 9);
			const newCard = document.createElement('div');
			newCard.className = 'card';
			newCard.setAttribute('draggable', 'true');
			newCard.dataset.id = id;
			newCard.tabIndex = 0;
			newCard.innerHTML = '<div class="card-body">New task</div>';
			dz.insertBefore(newCard, dz.firstChild);
			flash(newCard);
		};

		board.addEventListener('dragstart', handleDragStart);
		board.addEventListener('dragend', handleDragEnd);
		board.addEventListener('dragover', handleDragOver);
		board.addEventListener('drop', handleDrop);
		board.addEventListener('keydown', handleKeyDown);

		const addButtons = board.querySelectorAll('.add-btn');
		addButtons.forEach((btn) => {
			btn.addEventListener('click', handleAddClick);
		});

		// Make images non-draggable
		board.querySelectorAll('img').forEach((img) => img.setAttribute('draggable', 'false'));

		// Touch support
		let touchData = null;

		const handleTouchStart = (e) => {
			const t = e.target.closest('.card');
			if (!t) return;
			touchData = {
				node: t,
				startX: e.touches[0].clientX,
				startY: e.touches[0].clientY,
			};
			t.classList.add('dragging');
		};

		const handleTouchMove = (e) => {
			if (!touchData) return;
			e.preventDefault();
			const touch = e.touches[0];
			const el = touchData.node;
			el.style.position = 'fixed';
			el.style.left = touch.clientX - 120 + 'px';
			el.style.top = touch.clientY - 40 + 'px';
			el.style.zIndex = 9999;
		};

		const handleTouchEnd = (e) => {
			if (!touchData) return;
			const el = touchData.node;
			el.style.position = '';
			el.style.left = '';
			el.style.top = '';
			el.style.zIndex = '';
			el.classList.remove('dragging');
			touchData = null;
		};

		board.addEventListener('touchstart', handleTouchStart, { passive: true });
		board.addEventListener('touchmove', handleTouchMove, { passive: false });
		board.addEventListener('touchend', handleTouchEnd);

		return () => {
			board.removeEventListener('dragstart', handleDragStart);
			board.removeEventListener('dragend', handleDragEnd);
			board.removeEventListener('dragover', handleDragOver);
			board.removeEventListener('drop', handleDrop);
			board.removeEventListener('keydown', handleKeyDown);
			addButtons.forEach((btn) => {
				btn.removeEventListener('click', handleAddClick);
			});
			board.removeEventListener('touchstart', handleTouchStart);
			board.removeEventListener('touchmove', handleTouchMove);
			board.removeEventListener('touchend', handleTouchEnd);
		};
	}, []);

	return (
		<main className="main">
			<section className="page-title">
				<h1>Manage Tasks</h1>
				<p className="muted">Kanban, statuses, and assignments</p>
			</section>
			<section id="kanban-section" style={{ display: 'block', width: '100%', marginTop: '16px' }}>
				<style
					dangerouslySetInnerHTML={{
						__html: `
            /* Board layout */
            #kanban-section {
              font-family: Roboto, Helvetica, Arial, sans-serif;
              -webkit-font-smoothing: antialiased;
              text-size-adjust: 100%;
              width: 100%;
              max-width: 100%;
              margin: 0;
              padding: 0;
              box-sizing: border-box;
              position: relative;
              border-radius: 16px;
              overflow: hidden;
            }
            .board {
              display: flex;
              flex-direction: row;
              gap: 16px;
              padding: 16px;
              background: rgba(255, 255, 255, 0.4);
              backdrop-filter: blur(20px) saturate(180%);
              -webkit-backdrop-filter: blur(20px) saturate(180%);
              box-sizing: border-box;
              width: 100%;
              max-width: 100%;
              min-height: calc(100vh - 200px);
              overflow-x: auto;
              overflow-y: hidden;
              position: relative;
              z-index: 1;
              border-radius: 16px;
              box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
            }
            .column {
              display: flex;
              flex-direction: column;
              flex: 1 1 0;
              min-width: 260px;
              max-width: 100%;
              min-height: calc(100vh - 220px);
              background: rgba(255, 255, 255, 0.6);
              backdrop-filter: blur(15px) saturate(160%);
              -webkit-backdrop-filter: blur(15px) saturate(160%);
              border-radius: 12px;
              box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.6);
              box-sizing: border-box;
              border: 1px solid rgba(255, 255, 255, 0.3);
              position: relative;
            }
            .column::before {
              content: '';
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              height: 1px;
              background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent);
              pointer-events: none;
            }
            .column-header {
              display: flex;
              align-items: center;
              justify-content: space-between;
              padding: 12px;
              border-bottom: 1px solid rgba(230, 233, 239, 0.5);
              background: linear-gradient(135deg, #4f8cff, #1e3c72);
              backdrop-filter: blur(10px);
              -webkit-backdrop-filter: blur(10px);
              border-top-left-radius: 12px;
              border-top-right-radius: 12px;
              flex-shrink: 0;
              box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
            }
            .column-title {
              margin: 0;
              font-size: 1.12rem;
              color: white;
              font-weight: 600;
            }
            .add-btn {
              height: 28px;
              min-width: 28px;
              padding: 0 8px;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              border-radius: 6px;
              border: 1px solid #2c3e50;
              background: #2c3e50;
              color: #fff;
              cursor: pointer;
              font-weight: 700;
              box-shadow: none;
              font-size: 14px;
            }
            .dropzone {
              padding: 12px;
              min-height: 120px;
              flex: 1;
              overflow-y: auto;
              overflow-x: hidden;
              box-sizing: border-box;
              background: rgba(255, 255, 255, 0.2);
              backdrop-filter: blur(5px);
              -webkit-backdrop-filter: blur(5px);
            }
            /* Card */
            .card {
              display: flex;
              flex-direction: column;
              width: 100%;
              background: rgba(255, 255, 255, 0.85);
              backdrop-filter: blur(10px) saturate(150%);
              -webkit-backdrop-filter: blur(10px) saturate(150%);
              border-radius: 10px;
              padding: 12px;
              margin-bottom: 12px;
              box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.8);
              cursor: grab;
              box-sizing: border-box;
              white-space: normal;
              user-select: none;
              height: auto;
              min-height: auto;
              flex-shrink: 0;
              flex-grow: 0;
              border: 1px solid rgba(255, 255, 255, 0.5);
              position: relative;
              overflow: hidden;
            }
            .card::before {
              content: '';
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              height: 1px;
              background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.9), transparent);
              pointer-events: none;
            }
            .card.dragging {
              opacity: 0.6;
              transform: scale(0.995);
              cursor: grabbing;
            }
            .card-media {
              width: 100%;
              height: 120px;
              object-fit: cover;
              border-radius: 8px;
              display: block;
              margin-bottom: 10px;
              flex-shrink: 0;
            }
            .card-header {
              display: flex;
              align-items: flex-start;
              justify-content: space-between;
              gap: 8px;
              margin-bottom: 8px;
              width: 100%;
              flex-shrink: 0;
            }
            .card-title-wrapper {
              flex: 1;
              min-width: 0;
            }
            .card-title-wrapper .card-body {
              margin: 0;
              padding: 0;
            }
            .card-badge {
              display: inline-flex;
              align-items: center;
              padding: 4px 8px;
              border-radius: 999px;
              font-size: 12px;
              font-weight: 600;
              background: #d0d0d0;
              color: #222;
              white-space: nowrap;
              flex-shrink: 0;
              line-height: 1.2;
              align-self: flex-start;
            }
            .card-body {
              color: #344767;
              font-size: 0.95rem;
              line-height: 1.4;
              margin: 0;
              width: 100%;
              flex-shrink: 0;
            }
            .card-body > div:first-child {
              margin-bottom: 8px;
            }
            .card-meta {
              display: flex;
              align-items: center;
              justify-content: space-between;
              margin-top: 10px;
              gap: 10px;
              width: 100%;
              flex-shrink: 0;
            }
            .meta-left {
              display: flex;
              align-items: center;
              gap: 8px;
            }
            .file-count {
              display: flex;
              align-items: center;
              gap: 6px;
              font-size: 0.9rem;
              color: #6b7280;
            }
            .avatars {
              display: flex;
              align-items: center;
              gap: 6px;
            }
            .avatar {
              width: 28px;
              height: 28px;
              border-radius: 50%;
              overflow: hidden;
              display: inline-block;
              border: 2px solid #fff;
              box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.04);
            }
            .avatar img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              display: block;
            }
            /* small helpers */
            .badge-errors {
              background: #ffb3b3;
              color: #7a1b1b;
            }
            .badge-updates {
              background: #e6f0ff;
              color: #154a8a;
            }
            .badge-in-review {
              background: #fff5d6;
              color: #6a4a00;
            }
            .progress {
              width: 100%;
              height: 8px;
              background: #eef2f6;
              border-radius: 999px;
              overflow: hidden;
              flex-shrink: 0;
            }
            .progress > i {
              display: block;
              height: 100%;
              background: #2d8be5;
              transform-origin: left center;
            }
            /* scroll styling */
            .dropzone::-webkit-scrollbar,
            .board::-webkit-scrollbar {
              height: 8px;
              width: 8px;
            }
            .dropzone::-webkit-scrollbar-thumb,
            .board::-webkit-scrollbar-thumb {
              background: #d1d5db;
              border-radius: 999px;
            }
            /* responsive */
            @media (max-width: 1200px) {
              .board {
                gap: 12px;
                padding: 12px;
              }
              .column {
                min-width: 240px;
              }
            }
            @media (max-width: 992px) {
              .board {
                gap: 10px;
                padding: 10px;
              }
              .column {
                min-width: 220px;
              }
            }
            @media (max-width: 768px) {
              .board {
                flex-direction: column;
                overflow-x: hidden;
                overflow-y: auto;
              }
              .column {
                min-width: 100%;
                width: 100%;
                max-width: 100%;
                min-height: 300px;
              }
            }
            @media (max-width: 480px) {
              .board {
                padding: 8px;
                gap: 8px;
              }
              .column {
                min-height: 250px;
              }
            }
          `,
					}}
				/>
				<div
					className="board"
					role="list"
					aria-label="kanban-board"
					id="board-droppable"
					data-rbd-droppable-context-id="0"
				>
					{/* Backlog */}
					<div className="column" data-id="backlog" aria-label="Backlog column">
						<div className="column-header" tabIndex={0}>
							<h6 className="column-title">Backlog</h6>
							<button className="add-btn" title="Add">
								+
							</button>
						</div>
						<div className="dropzone" data-droppable-id="acaf3715-10da-44fa-80ae-e74581504e01">
							<div
								className="card"
								draggable="true"
								data-id="7855c4a5-9237-4c67-8386-edeb7dc4f886"
								tabIndex={0}
							>
								<div className="card-body">Change me to change title</div>
							</div>
							<div
								className="card"
								draggable="true"
								data-id="b4c9b5d8-726d-43ff-b748-0f1de8ae4dc8"
								tabIndex={0}
							>
								<div className="card-body">Drag me to 'In progress' section</div>
							</div>
							<div
								className="card"
								draggable="true"
								data-id="0f05bf9b-3a73-49d0-ba06-255e1f6104e9"
								tabIndex={0}
							>
								<img
									className="card-media"
									src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop"
									alt="office"
									draggable="false"
								/>
								<div className="card-header">
									<div className="card-title-wrapper">
										<div className="card-body">Website Design: New cards for blog section and profile details</div>
									</div>
									<span className="card-badge">pending</span>
								</div>
								<div className="card-meta">
									<div className="meta-left">
										<div className="file-count">
											📎 <span style={{ fontWeight: 600 }}>3</span>
										</div>
									</div>
									<div className="avatars">
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=1" alt="a" draggable="false" />
										</div>
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=2" alt="b" draggable="false" />
										</div>
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=3" alt="c" draggable="false" />
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* In progress */}
					<div className="column" data-id="in-progress">
						<div className="column-header" tabIndex={0}>
							<h6 className="column-title">In progress</h6>
							<button className="add-btn" title="Add">
								+
							</button>
						</div>
						<div className="dropzone" data-droppable-id="0ed24dc1-02e7-4f4f-b5fe-94b7841290f3">
							<div
								className="card"
								draggable="true"
								data-id="08e73daa-4358-40bf-8f03-6d338733015c"
							>
								<div className="card-header">
									<div className="card-title-wrapper">
										<div className="card-body">Fix firefox errors</div>
									</div>
									<span className="card-badge badge-errors">errors</span>
								</div>
								<div className="card-meta">
									<div className="meta-left">
										<div className="file-count">
											📎 <strong>9</strong>
										</div>
									</div>
									<div className="avatars">
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=2" alt="" draggable="false" />
										</div>
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=3" alt="" draggable="false" />
										</div>
									</div>
								</div>
							</div>
							<div
								className="card"
								draggable="true"
								data-id="fb1a97e9-c09b-4074-a045-38fc960e6544"
							>
								<div className="card-header">
									<div className="card-title-wrapper">
										<div className="card-body">Argon Dashboard PRO - React</div>
									</div>
									<span className="card-badge badge-updates">updates</span>
								</div>
								<div className="card-meta">
									<div className="meta-left">
										<div className="file-count">
											📎 <strong>3</strong>
										</div>
									</div>
									<div className="avatars">
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=5" alt="" draggable="false" />
										</div>
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=4" alt="" draggable="false" />
										</div>
									</div>
								</div>
							</div>
							<div
								className="card"
								draggable="true"
								data-id="dafc39b4-2681-4c0b-a3b2-2f77c6107292"
							>
								<img
									className="card-media"
									src="https://images.unsplash.com/photo-1556761175-4b46a572b786?w=400&h=300&fit=crop"
									alt="meeting"
									draggable="false"
								/>
								<div className="card-header">
									<div className="card-title-wrapper">
										<div className="card-body">ReactJS v17 Updates</div>
									</div>
									<span className="card-badge badge-updates">updates</span>
								</div>
								<div className="card-meta">
									<div className="meta-left">
										<div className="file-count">
											📎 <strong>3</strong>
										</div>
									</div>
									<div className="avatars">
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=1" alt="" draggable="false" />
										</div>
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=2" alt="" draggable="false" />
										</div>
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=3" alt="" draggable="false" />
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* In review */}
					<div className="column" data-id="in-review">
						<div className="column-header" tabIndex={0}>
							<h6 className="column-title">In review</h6>
							<button className="add-btn" title="Add">
								+
							</button>
						</div>
						<div className="dropzone" data-droppable-id="c7edb41d-2c5a-4c74-bbdd-eb65f897057a">
							<div
								className="card"
								draggable="true"
								data-id="83e27627-d236-456b-89ae-78b2ef74f8d9"
							>
								<div className="card-header">
									<div className="card-title-wrapper">
										<div className="card-body">Responsive Changes</div>
									</div>
									<span className="card-badge" style={{ background: '#eaf8ff', color: '#0b4b73' }}>
										in testing
									</span>
								</div>
								<div className="card-meta">
									<div className="meta-left">
										<div className="file-count">
											📎 <strong>11</strong>
										</div>
									</div>
									<div className="avatars">
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=3" alt="" draggable="false" />
										</div>
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=2" alt="" draggable="false" />
										</div>
									</div>
								</div>
							</div>
							<div
								className="card"
								draggable="true"
								data-id="06add1df-810f-4531-acc0-477724f85ac7"
							>
								<div className="card-header">
									<div className="card-title-wrapper">
										<div className="card-body">Change images dimension</div>
									</div>
									<span className="card-badge" style={{ background: '#fff3d6', color: '#7a5a00' }}>
										in review
									</span>
								</div>
								<div style={{ marginTop: '10px' }}>
									<div className="progress" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100">
										<i style={{ width: '80%' }}></i>
									</div>
								</div>
								<div className="card-meta">
									<div></div>
									<div className="avatars">
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=3" alt="" draggable="false" />
										</div>
									</div>
								</div>
							</div>
							<div
								className="card"
								draggable="true"
								data-id="5131d201-57d9-4563-8dda-063614df9c4f"
							>
								<div className="card-header">
									<div className="card-title-wrapper">
										<div className="card-body">Update links</div>
									</div>
									<span className="card-badge badge-in-review">in review</span>
								</div>
								<div style={{ marginTop: '10px' }}>
									<div className="progress" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100">
										<i style={{ width: '60%' }}></i>
									</div>
								</div>
								<div className="card-meta">
									<div className="meta-left">
										<div className="file-count">
											📎 <strong>6</strong>
										</div>
									</div>
									<div className="avatars">
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=5" alt="" draggable="false" />
										</div>
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=1" alt="" draggable="false" />
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Done */}
					<div className="column" data-id="done">
						<div className="column-header" tabIndex={0}>
							<h6 className="column-title">Done</h6>
							<button className="add-btn" title="Add">
								+
							</button>
						</div>
						<div className="dropzone" data-droppable-id="a62cf4d0-fcbe-4f39-8bd9-96dbef1b92dc">
							<div
								className="card"
								draggable="true"
								data-id="51820ee1-aba1-4b67-83da-1aaa0a99bc4b"
							>
								<img
									className="card-media"
									src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop"
									alt="home"
									draggable="false"
								/>
								<div className="card-header">
									<div className="card-title-wrapper">
										<div className="card-body">Redesign for the home page</div>
									</div>
									<span className="card-badge" style={{ background: '#dff0e6', color: '#0b5b2b' }}>
										done
									</span>
								</div>
								<div className="card-meta">
									<div className="meta-left">
										<div className="file-count">
											📎 <strong>8</strong>
										</div>
									</div>
									<div className="avatars">
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=5" alt="" draggable="false" />
										</div>
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=1" alt="" draggable="false" />
										</div>
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=4" alt="" draggable="false" />
										</div>
									</div>
								</div>
							</div>
							<div
								className="card"
								draggable="true"
								data-id="535061f9-52d6-456f-8168-d582828a6711"
							>
								<div className="card-header">
									<div className="card-title-wrapper">
										<div className="card-body">Schedule winter campaign</div>
									</div>
									<span className="card-badge" style={{ background: '#dff0e6', color: '#0b5b2b' }}>
										done
									</span>
								</div>
								<div className="card-meta">
									<div className="meta-left">
										<div className="file-count">
											📎 <strong>2</strong>
										</div>
									</div>
									<div className="avatars">
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=1" alt="" draggable="false" />
										</div>
										<div className="avatar">
											<img src="https://i.pravatar.cc/150?img=4" alt="" draggable="false" />
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</main>
	);
}

export default ManageTasksPage;
