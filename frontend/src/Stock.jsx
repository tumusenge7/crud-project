import React, { useEffect, useState } from 'react'
import api from './Api'
import { useNavigate } from 'react-router-dom'
function Stock() {
    const [inputs, setInputs] = useState({
        product_name: '',
        quantity: '',
        price: ''
    })
    const [products, setProducts] = useState([])
    const navigate = useNavigate()
    const handleSubmit = (e) => {
        e.preventDefault()
        api.post('/stock', inputs)
            .then(res => {
                navigate('/stock')
                setInputs('')
            })
            .catch(err => console.log(err))
    }
    useEffect(() => {
        api.get('/stock')
            .then((res) => {
                setProducts(res.data)
            })
            .catch((err) => {
                console.log(err)
            })

    }, [])
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" name='product_name' placeholder='product_name' onChange={(e) => setInputs({ ...inputs, product_name: e.target.value })} /><br />
                <input type="number" name='quantity' placeholder='quantity' onChange={(e) => setInputs({ ...inputs, quantity: e.target.value })} /><br />
                <input type="text" name='price' name='price' placeholder='price' onChange={(e) => setInputs({ ...inputs, price: e.target.value })} /><br />
                <button>Add product</button>
            </form>
            <table border={2}>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>product_name</th>
                        <th>quantity</th>
                        <th>price</th>
                        <th>action</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((products) => (
                        <tr key={products.id}>
                            <td>{products.id}</td>
                            <td>{products.product_name}</td>
                            <td>{products.quantity}</td>
                            <td>{products.price}</td>
                            <td><button>edit</button>
                                <button>delete</button>
                            </td>
                        </tr>

                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Stock
