import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Create() {
    let location = useLocation()
    let navigate = useNavigate()

    const [formData, setFormData] = useState({})
    const getData = (event) => {
        let { name, value } = event.target;

        let inputs = { [name]: value }
        setFormData({ ...formData, ...inputs })
        }

    const postData = () => {
        axios
        .post(`https://620e4909585fbc3359dcd2a5.mockapi.io/api/users`, formData)
        .then(() => {
            alert('Data Sent!')
            setFormData({})      
            navigate('/read')     
        })
        .catch((err) => {
            console.log(err)
        })
    }

    const putData = () => {
        axios
        .put(`https://620e4909585fbc3359dcd2a5.mockapi.io/api/users/${formData.id}`, formData)
        .then(() => {
            alert('Data Updated!')
            setFormData({})      
            navigate('/read')     
        })
        .catch((err) => {
            console.log(err)
        })
    }

    useEffect(() => {
        if (location.state) setFormData(location.state.data)
    }, [])
    return (
        <div className='create-page'>
            <input
                placeholder='Enter your Name'
                name='name'
                onChange={(event) => getData(event)}
                value={formData.name ?? ''}
            />
            <input
                placeholder='Enter your Age'
                name='age'
                onChange={(event) => getData(event)}
                value={formData.age ?? ''}

            />
            <input
                placeholder='Are you Married?'
                name='isMarried'
                onChange={(event) => getData(event)}
                value={formData.isMarried ?? ''}

            />

            <button onClick={location.state?.data ? putData : postData}>
                {location.state?.data ? `Update` : `Send`} Data
            </button>
        </div>
    )
};