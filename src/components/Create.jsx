import React, { useState } from 'react'
import axios from 'axios'

export default function Create() {
    const [formData, setFormData] = useState({})
    //testing
    const getData = (event) => {
        let { name, value } = event.target;

        if (name === 'isMarried') {
            if (value === 'Yes') {
                let inputs = { [name]: value }
                setFormData({ ...formData, ...inputs, isMarried: true })
            } else {
                let inputs = { [name]: value }
                setFormData({ ...formData, ...inputs, isMarried: false })
            }
        }
        else {
            let inputs = { [name]: value }
            setFormData({ ...formData, ...inputs })
        }
    }

    console.log(formData)
    return (
        <div className='create-page'>
            <input
                placeholder='Enter your Name'
                name='name'
                onChange={(event) => getData(event)}
            />
            <input
                placeholder='Enter your Age'
                name='Age'
                onChange={(event) => getData(event)}
            />
            <input
                placeholder='Are you Married?'
                name='isMarried'
                onChange={(event) => getData(event)}
            />

            <button>Send Data</button>
        </div>
    )
}