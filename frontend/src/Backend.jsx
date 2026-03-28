import React from 'react'
import { useEffect } from 'react';
import axios from "axios"
import { useState } from 'react';

const Backend = () => {
    const [data, setData] = useState("");

    const fetch  = async () => {
        const result = await axios.get("http://localhost:3000/");
        console.log(result.data);
        setData(result.data);
        
    }

    useEffect(()=> {
        fetch();
    }, [])


  return (
    <div>
      <h2>{data}</h2>
    </div>
  )
}

export default Backend
