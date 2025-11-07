import React, { useEffect, useMemo, useState } from 'react';

function TeamButtons() {
    const [selected, setSelected] = useState('Team A');
    const teamMap = useMemo(() => ({ 'Team A': 'A', 'Team B': 'B', 'Team C': 'C', 'Team D': 'D' }), []);

    useEffect(() => {
        // On mount, read current path like /teams/A and set selection
        const match = (window.location.pathname || '').match(/\/teams\/(A|B|C|D)$/i);
        if (match) {
            const code = match[1].toUpperCase();
            const name = Object.keys(teamMap).find(k => teamMap[k] === code) || null;
            setSelected(name);
        } else {
            // Default to Team A if no URL match
            setSelected('Team A');
            window.history.pushState({}, '', '/teams/A');
        }
    }, [teamMap]);

    function handleSelect(name) {
        const code = teamMap[name];
        if (code) {
            const newPath = `/teams/${code}`;
            window.history.pushState({}, '', newPath);
            setSelected(name);
        }
    }

    return (
		<section className="team-buttons-section" style={{ marginBottom: 24 }}>
			<div className="team-buttons-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
                <button className="team-button-card" data-team="Team A" onClick={() => handleSelect('Team A')} aria-current={selected === 'Team A'} style={{ background: selected === 'Team A' ? undefined : 'transparent' }}>
					<div className="team-button-content">
                        <i className="bi bi-people-fill" style={{ fontSize: 24, marginBottom: 8, color: selected === 'Team A' ? undefined : '#000' }}></i>
                        <span className="team-button-label" style={{ color: selected === 'Team A' ? undefined : '#000' }}>Team A</span>
					</div>
				</button>
                <button className="team-button-card" data-team="Team B" onClick={() => handleSelect('Team B')} aria-current={selected === 'Team B'} style={{ background: selected === 'Team B' ? undefined : 'transparent' }}>
					<div className="team-button-content">
                        <i className="bi bi-people-fill" style={{ fontSize: 24, marginBottom: 8, color: selected === 'Team B' ? undefined : '#000' }}></i>
                        <span className="team-button-label" style={{ color: selected === 'Team B' ? undefined : '#000' }}>Team B</span>
					</div>
				</button>
                <button className="team-button-card" data-team="Team C" onClick={() => handleSelect('Team C')} aria-current={selected === 'Team C'} style={{ background: selected === 'Team C' ? undefined : 'transparent' }}>
					<div className="team-button-content">
                        <i className="bi bi-people-fill" style={{ fontSize: 24, marginBottom: 8, color: selected === 'Team C' ? undefined : '#000' }}></i>
                        <span className="team-button-label" style={{ color: selected === 'Team C' ? undefined : '#000' }}>Team C</span>
					</div>
				</button>
                <button className="team-button-card" data-team="Team D" onClick={() => handleSelect('Team D')} aria-current={selected === 'Team D'} style={{ background: selected === 'Team D' ? undefined : 'transparent' }}>
					<div className="team-button-content">
                        <i className="bi bi-people-fill" style={{ fontSize: 24, marginBottom: 8, color: selected === 'Team D' ? undefined : '#000' }}></i>
                        <span className="team-button-label" style={{ color: selected === 'Team D' ? undefined : '#000' }}>Team D</span>
					</div>
				</button>
			</div>
		</section>
	);
}

export default TeamButtons;
