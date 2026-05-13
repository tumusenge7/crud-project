

// import React, { useState } from 'react'
// import api from './Api'
// function Register() {
//     const [inputs, setInputs] = useState({
//         fname: '',
//         lname: '',
//         email: '',
//         password: ''
//     })
//     const handleSubmit = (e) => {
//         e.preventDefault()
//         api.post('register', inputs)
//             .then(res => {
//                 navigate
//             })
//     }

//     return (
//         <div>
//             <form >
//                 fname: <input type="text" name='fname' onChange={(e) => setInputs({ ...inputs, fname: e.target.value })} /><br />
//                 lname: <input type="text" name='lname' onChange={(e) => setInputs({ ...inputs, lname: e.target.value })} /><br />
//                 email: <input type="email" name='email' onChange={(e) => setInputs({ ...inputs, email: e.target.value })} /><br />
//                 password: <input type="password" name="password" onChange={(e) => setInputs({ ...inputs, password: e.target.value })} /><br />
//                 <button>signup</button>
//             </form>
//         </div>
//     )
// }

// export default Register
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from "./Api"
function Register() {
    const [inputs, setInputs] = useState({
        name: '',
        email: '',
        password: ''
    })
    const navigate = useNavigate()
    const handleSubmit = async (e) => {
        e.preventDefault()
        await api.post('/register', inputs)
            .then((res) => {
                navigate('/')
            })
            .catch(err => console.log(err))
    }
    return (
        <div>
            <h2>Registration form</h2>
            <form onSubmit={handleSubmit} >
                name: <input type="text" name='name' onChange={(e) => setInputs({ ...inputs, name: e.target.value })} /><br />
                email : <input type="email" name="email" onChange={(e) => setInputs({ ...inputs, email: e.target.value })} /><br />
                password: <input type="password" name="password" onChange={(e) => setInputs({ ...inputs, password: e.target.value })} /><br />
                <button>Register</button>
            </form>
        </div>
    )
}

export default Register