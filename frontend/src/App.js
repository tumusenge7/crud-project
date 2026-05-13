import React from 'react'
import Register from './Register'
import { Route, Routes, BrowserRouter } from 'react-router-dom'
import Login from './Login'
import Dashboard from './Dashboard'
import Stock from './Stock'

function App() {
    return (
        <div>
            <BrowserRouter>
                <Routes>
                    <Route path='/register' element={<Register />} />
                    <Route path='/' element={<Login />} />
                    <Route path='/dashboard' element={<Dashboard />} />
                    <Route path='/stock' element={<Stock />} />
                </Routes>
            </BrowserRouter>
        </div>
    )
}

export default App
