import React, { useEffect, useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import MainContent from './components/main/MainContent'
import TasksPage from './components/views/TasksPage'
import ManageTasksPage from './components/views/ManageTasksPage'
import TeamPage from './components/views/TeamPage'
import MessagesPage from './components/views/MessagesPage'
import LoginPage from './components/views/LoginPage'
import { getAuthToken, getAuthUser, setAuthToken, setAuthUser, clearAuthToken, clearAuthUser } from './lib/api'

function App() {
    // Route to URL mapping
    const routeToPath = {
        'dashboard': '/dashboard',
        'tasks': '/task-management',
        'manage-tasks': '/manage-tasks',
        'team': '/team-members',
        'messages': '/messages'
    }
    
    // URL path to route mapping
    const pathToRoute = {
        '/': 'dashboard',
        '/dashboard': 'dashboard',
        '/task-management': 'tasks',
        '/manage-tasks': 'manage-tasks',
        '/team-members': 'team',
        '/messages': 'messages'
    }

    const [route, setRoute] = useState('dashboard')
    const [auth, setAuth] = useState(null) // { user, token }

    // Initialize auth and route from URL on first load
    useEffect(() => {
        const token = getAuthToken()
        const user = getAuthUser()
        if (token && user) {
            setAuth({ user, token })
            
            // Read route from URL
            const currentPath = window.location.pathname
            const routeFromPath = pathToRoute[currentPath] || 'dashboard'
            setRoute(routeFromPath)
            
            // Update URL if it doesn't match expected format
            if (!pathToRoute[currentPath]) {
                window.history.replaceState({}, '', routeToPath[routeFromPath])
            }
        }
    }, [])

    // Update URL when route changes
    useEffect(() => {
        if (auth) {
            const path = routeToPath[route] || '/dashboard'
            window.history.pushState({ route }, '', path)
            localStorage.setItem('active_route', route)
        }
    }, [route, auth])

    // Handle browser back/forward buttons
    useEffect(() => {
        function handlePopState(event) {
            const currentPath = window.location.pathname
            const routeFromPath = pathToRoute[currentPath] || 'dashboard'
            setRoute(routeFromPath)
        }

        window.addEventListener('popstate', handlePopState)
        return () => window.removeEventListener('popstate', handlePopState)
    }, [])

    // Handle navigation
    function handleNavigate(newRoute) {
        setRoute(newRoute)
    }

    // Logout handler
    function handleLogout() {
        clearAuthToken()
        clearAuthUser()
        localStorage.removeItem('active_route')
        setAuth(null)
        setRoute('dashboard')
        window.history.pushState({}, '', '/')
    }

	function renderRoute() {
		switch (route) {
			case 'dashboard':
				return <MainContent />
			case 'tasks':
				return <TasksPage />
			case 'manage-tasks':
				return <ManageTasksPage />
			case 'team':
				return <TeamPage />
			case 'messages':
				return <MessagesPage />
			default:
				return <MainContent />
		}
	}
    if (!auth) {
        return (
            <div style={{ minHeight: '100vh', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
                <LoginPage
                    onLogin={({ user, token }) => {
                        setAuth({ user, token })
                        setAuthToken(token)
                        setAuthUser(user)
                        // Always land on dashboard after login
                        setRoute('dashboard')
                        window.history.pushState({}, '', '/dashboard')
                    }}
                    onSignup={() => alert('Navigate to signup')}
                />
            </div>
        )
    }

    return (
        <>
            <Sidebar activeRoute={route} onNavigate={handleNavigate} onLogout={handleLogout} />
            <div className="app">
                <Topbar onLogout={handleLogout} />
                {renderRoute()}
            </div>
        </>
    )
}

export default App
