import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function MovieDetails() {
    let {id}=useParams();
    const [detailsmovie,setDetailsMovie]=useState({})
   async function TrendDetailsMovie(id) {
        let {data}=await axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=44ee5523e457e74020effc2bddc4592e`)
        console.log(data)
        setDetailsMovie(data)
    }

    useEffect(()=>{
        TrendDetailsMovie(id)
    })
  return <>
  <div className='bg-dark'>
    <div className="container">
        <div className="row">
    <div className="col-md-3 m-5">
        <img src={'https://image.tmdb.org/t/p/w500/'+detailsmovie.poster_path} alt="" className='w-100 rounded-5'/>
    </div>
    <div className="col-md-6">
        <h1 className='mt-5 mb-4 fs-5 text-warning'>{detailsmovie.title}</h1>
        <hr className='text-warning-emphasis'/>
        <p className='text-warning'>{detailsmovie.tagline}</p>
        <ul className='list-unstyled d-flex'>{detailsmovie.genres?.map(x=> <div key={detailsmovie.id} className='bg-warning text-dark p-2 mx-2 rounded-2 h6'>{x.name}</div>)}</ul>
        <p className='text-warning'>Vote : {detailsmovie?.vote_average?.toFixed(1)}</p>
        <p className='text-warning'>Vote Count : {detailsmovie?.vote_count?.toFixed(1)}</p>
        <p className='text-warning'>Popularity : {detailsmovie?.popularity?.toFixed(1)}</p>
        <p className='text-warning'>Release Date : {detailsmovie?.release_date}</p>
        <p className='text-warning'>{detailsmovie.overview}</p>
    </div>
    </div> 
    </div>
  </div>
  </>
}
