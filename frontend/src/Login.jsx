import { Link } from 'react-router-dom'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from "./Api"
function Login() {
    const [inputs, setInputs] = useState({
        email: '',
        password: ''
    })
    const [message, setMessage] = useState('')
    const navigate = useNavigate()
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const res = await api.post('/login', inputs)
            setMessage(res.data)
            setTimeout(() => {
                navigate('/dashboard')
            }, 1000)

        } catch (err) {
            setMessage(err.response.data)
        }
    }

    return (
        <div>
            <h2>Login form</h2>
            <form onSubmit={handleSubmit} >

                email : <input type="email" name="email" onChange={(e) => setInputs({ ...inputs, email: e.target.value })} /><br />
                password: <input type="password" name="password" onChange={(e) => setInputs({ ...inputs, password: e.target.value })} /><br />
                <button>login</button>
            </form>
            <p>{message}</p>
            <Link to='/register'>register</Link>
        </div>
    )
}

export default Login
