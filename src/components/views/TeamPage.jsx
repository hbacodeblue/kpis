import React from 'react';
import TeamPerformanceCards from '../main/TeamPerformanceCards';

function TeamPage() {
	return (
        <main className="main">
            <section style={{ padding: '1px' }}>
                {/* Placeholder Card */}
                
                {/* Team Performance Section placed directly under the placeholder card */}
                <TeamPerformanceCards />
            </section>
        </main>
	);
}

export default TeamPage;
