import React from 'react'
import { Link } from 'react-router-dom'
function Dashboard() {
    return (
        <div>
            <h1>stock management system</h1>
            <div>
                <Link to='/stock'> stock</Link>
                <Link to='/stock'> stockin</Link>
                <Link to='/stock'> stockout</Link>
            </div>
        </div>
    )
}

export default Dashboard
