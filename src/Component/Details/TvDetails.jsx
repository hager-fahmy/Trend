import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function TvDetails() {
    let {id}=useParams();
    const [detailstv,setDetailsTv]=useState({})
   async function TrendDetailsTv(id) {
        let {data}=await axios.get(`https://api.themoviedb.org/3/tv/${id}?api_key=44ee5523e457e74020effc2bddc4592e`)
        console.log(data)
        setDetailsTv(data)
    }

    useEffect(()=>{
        TrendDetailsTv(id)
    })
  return <>
  <div className='bg-dark'>
    <div className="container">
        <div className="row">
    <div className="col-md-3 m-5">
        <img src={'https://image.tmdb.org/t/p/w500/'+detailstv.poster_path} alt="" className='w-100 rounded-5'/>
    </div>
    <div className="col-md-6">
        <h1 className='mt-5 mb-4 fs-5 text-warning'>{detailstv.name}</h1>
        <hr className='text-warning-emphasis'/>
        <p className='text-warning'>{detailstv.tagline}</p>
        <ul className='list-unstyled d-flex'>{detailstv.genres?.map(x=> <div key={detailstv.id} className='bg-warning text-dark p-2 mx-2 rounded-2 h6'>{x.name}</div>)}</ul>
        <p className='text-warning'>Vote : {detailstv?.vote_average?.toFixed(1)}</p>
        <p className='text-warning'>Vote Count : {detailstv?.vote_count?.toFixed(0)}</p>
        <p className='text-warning'>Popularity : {detailstv?.popularity?.toFixed(1)}</p>
        <p className='text-warning'>Last Air Date : {detailstv?.last_air_date}</p>
        <p className='text-warning'>{detailstv.overview}</p>
    </div>
    </div> 
    </div>
  </div>
  </>
}





