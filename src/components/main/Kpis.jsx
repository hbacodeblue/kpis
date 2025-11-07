import React, { useEffect, useMemo, useState } from 'react';
import { authFetch } from '../../lib/api';

function Kpis() {
    const [tasks, setTasks] = useState([]);
    const [usersCount, setUsersCount] = useState(0);
    const [loading, setLoading] = useState(true);
    

    useEffect(() => {
        const abortController = new AbortController();
        const { signal } = abortController;

        async function fetchData() {
            setLoading(true);
            try {
                const [tasksRes, usersRes] = await Promise.all([
                    authFetch('/api/tasks', { signal }),
                    authFetch('/api/users', { signal })
                ]);

                let tasksJson = [];
                try {
                    const data = await tasksRes.json();
                    // Handle both { data: [...] } and [...] shapes
                    tasksJson = Array.isArray(data) ? data : (Array.isArray(data?.data) ? data.data : []);
                } catch (_) {
                    tasksJson = [];
                }

                let usersJson = [];
                try {
                    const data = await usersRes.json();
                    usersJson = Array.isArray(data) ? data : (Array.isArray(data?.data) ? data.data : []);
                } catch (_) {
                    usersJson = [];
                }

                setTasks(tasksJson);
                setUsersCount(usersJson.length);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    console.error('Failed loading KPIs:', err);
                    setTasks([]);
                    setUsersCount(0);
                }
            } finally {
                setLoading(false);
            }
        }

        fetchData();
        return () => abortController.abort();
    }, []);

    const { totalTasks, completedTasks, activeTasks, completionRate } = useMemo(() => {
        const total = tasks.length;
        const isCompleted = (t) => {
            const s = (t?.status || t?.state || '').toString().toLowerCase();
            const flags = [t?.completed, t?.is_completed, t?.isCompleted, t?.done, t?.is_done];
            return s === 'completed' || flags.some(v => v === true || v === 1 || v === '1');
        };
        const completed = tasks.reduce((acc, t) => acc + (isCompleted(t) ? 1 : 0), 0);
        const active = Math.max(total - completed, 0);
        const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
        return { totalTasks: total, completedTasks: completed, activeTasks: active, completionRate: rate };
    }, [tasks]);

    const formatPercent = (n) => `${Number.isFinite(n) ? n : 0}%`;

    return (
        <section className="kpis">
            <article className="card kpi">
                <div className="kpi__body">
                    <div className="kpi__value">{loading ? '—' : totalTasks}</div>
                    <div className="kpi__label">Total Tasks</div>
                </div>
                <i className="bi bi-list-task kpi__icon"></i>
            </article>
            <article className="card kpi">
                <div className="kpi__body">
                    <div className="kpi__value">{loading ? '—' : activeTasks}</div>
                    <div className="kpi__label">Active Tasks</div>
                </div>
                <i className="bi bi-clock kpi__icon"></i>
            </article>
            <article className="card kpi">
                <div className="kpi__body">
                    <div className="kpi__value">{loading ? '—' : formatPercent(completionRate)}</div>
                    <div className="kpi__label">Completion Rate</div>
                </div>
                <i className="bi bi-graph-up kpi__icon"></i>
            </article>
            <article className="card kpi">
                <div className="kpi__body">
                    <div className="kpi__value">{loading ? '—' : usersCount}</div>
                    <div className="kpi__label">Team Members</div>
                </div>
                <i className="bi bi-people kpi__icon"></i>
            </article>
        </section>
    );
}

export default Kpis;
