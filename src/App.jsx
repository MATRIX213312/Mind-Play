import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import RequireAuth from './components/auth/RequireAuth'
import HomePage from './pages/HomePage'
import PlayPage from './pages/PlayPage'
import JoinPage from './pages/JoinPage'
import CreatePage from './pages/CreatePage'
import CreateGamePage from './pages/CreateGamePage'
import GamePage from './pages/GamePage'
import ProfilePage from './pages/ProfilePage'
import LeaderboardPage from './pages/LeaderboardPage'
import FriendsPage from './pages/FriendsPage'
import ShopPage from './pages/ShopPage'
import NotificationsPage from './pages/NotificationsPage'

const protectedPage = (element) => <RequireAuth>{element}</RequireAuth>

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/play" element={protectedPage(<PlayPage />)} />
        <Route path="/join" element={protectedPage(<JoinPage />)} />
        <Route path="/create" element={protectedPage(<CreatePage />)} />
        <Route path="/create-game" element={protectedPage(<CreateGamePage />)} />
        <Route path="/game" element={protectedPage(<GamePage />)} />
        <Route path="/profile" element={protectedPage(<ProfilePage />)} />
        <Route path="/leaderboard" element={protectedPage(<LeaderboardPage />)} />
        <Route path="/friends" element={protectedPage(<FriendsPage />)} />
        <Route path="/shop" element={protectedPage(<ShopPage />)} />
        <Route path="/notifications" element={protectedPage(<NotificationsPage />)} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  )
}

export default App
