import React from 'react';

function Topbar({ onLogout }) {
	return (
		<header className="topbar">
            <div className="topbar__left">
                <button className="icon-button topbar__menu" aria-label="Toggle sidebar">
                    <i className="bi bi-list"></i>
                </button>
                <button className="icon-button" aria-label="Notifications">
                    <i className="bi bi-bell"></i>
                    <span className="badge">3</span>
                </button>
                <button className="icon-button" aria-label="Toggle theme">
                    <i className="bi bi-moon"></i>
                </button>
                <button className="icon-button" aria-label="Settings"><i className="bi bi-gear"></i></button>
                <button className="logout-button" aria-label="Logout" onClick={onLogout}>
                    <i className="bi bi-box-arrow-right"></i>
                    <span className="ms">Logout</span>
                </button>
                <div className="dropdown">
                    <button className="dropdown__button">
                        <span className="me-2">EN</span><i className="bi bi-chevron-down"></i>
                    </button>
                </div>
                <div className="dropdown team-dropdown" style={{ position: 'relative' }}>
                    <button className="dropdown__button">
                        <span className="me-2">Team A</span><i className="bi bi-chevron-down"></i>
                    </button>
                </div>
            </div>
            <div className="topbar__right">
				<div className="search">
					<i className="bi bi-search"></i>
					<input type="text" placeholder="Search..." aria-label="Search" />
				</div>
				<div className="avatar">
					<span className="avatar__img" />
					<div className="avatar__hello">Hi, Admin</div>
				</div>
			</div>
		</header>
	);
}

export default Topbar;
