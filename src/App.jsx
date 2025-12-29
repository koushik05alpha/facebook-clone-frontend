import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Feed from './components/Feed';
import Widgets from './components/Widgets';
import Login from './components/Login';
import Profile from './components/Profile';
import Messages from './components/Messages';
import Notifications from './components/Notifications';
import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

function App() {
  const [user, setUser] = useState(true); // Mock user state

  return (
    <div className="bg-facebook-gray min-h-screen">
      {!user ? (
        <Login />
      ) : (
        <>
            <Header />
            <div className="flex">
                 <Routes>
                    <Route path="/" element={
                        <>
                            <Sidebar />
                            <Feed />
                            <Widgets />
                        </>
                    } />
                    <Route path="/profile" element={
                        <>
                            <Profile />
                        </>
                    } />
                     <Route path="/messages" element={
                        <>
                            <Messages />
                        </>
                    } />
                     <Route path="/notifications" element={
                        <>
                            <Notifications />
                        </>
                    } />
                 </Routes>
            </div>
        </>
      )}
    </div>
  )
}

export default App
