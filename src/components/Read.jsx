import React, { useEffect, useState } from 'react'
import {useNavigate} from 'react-router-dom'
import axios from 'axios'

export default function Read() {
  let navigate = useNavigate()
  const [apiData, setAPIData] = useState([])
  const getData = () => {
    axios
    .get(`https://620e4909585fbc3359dcd2a5.mockapi.io/api/users`)
    .then((response) => {
      setAPIData(response.data)
    })
  }

  const editField = (data) => {
    navigate('/', { state: { data } })
  }
  const deleteField = (id) => {
    axios
    .delete(`https://620e4909585fbc3359dcd2a5.mockapi.io/api/users/${id}`)
    .then(() => {
      getData()
    })
  }
  useEffect(() => {
    getData()
  }, [])
  return (
    <div>
      Read
      {apiData.map((data) => {
        return (
          <div className='grid-item' key={data.id}>
            <p>{data.id}</p>
            <p>{data.name}</p>
            <p>{data.age}</p>
            <button onClick={() => editField(data)}>Edit</button>
            <button onClick={() => deleteField(data.id)}>Delete</button>
          </div>
        )
      })}
    </div>
  )
}
