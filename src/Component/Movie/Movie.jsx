import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
export default function Movie() {
    const [movie,setMovie]=useState([])
    async function movieApi(){
        let {data}=await axios.get(`https://api.themoviedb.org/3/trending/movie/day?api_key=44ee5523e457e74020effc2bddc4592e`)
        console.log(data.results)
        setMovie(data.results)
    }
    useEffect(()=>{
        movieApi()
    },[])
  return <>
  <div className='bg-dark'>
    <div className="container">
        <div className="row">
            <div className="col-md-4"></div>
            <div className="col-md-4">
                <hr className='text-warning-emphasis'/>
                <h1 className='text-center text-warning'>Movie Trend</h1>
                <hr className='text-warning-emphasis'/>
            </div>
            <div className="col-md-4"></div>
            {movie.map((x,index)=><div className="col-md-3" key={index}>
                <Link to={`/moviedetails/${x.id}`} className='text-decoration-none'>
                <div className="position-relative">
                <img src={'https://image.tmdb.org/t/p/w500/'+x.poster_path} alt="" className='w-100 rounded-5'/>
                <div className="imglayer">
                    <div className="imginfo">
                        <h6>{x.title}</h6>
                    </div>
                    {x.vote_average?<div className='vote bg-dark h5'>{x.vote_average?.toFixed(1)}</div>:""}
                </div>
                </div>
                <h2 className='mt-3 mb-4 fs-5 text-warning-emphasis'>{x.title}</h2>
                </Link>
            </div>
        )}
        </div>
    </div>
  </div>
  </>
}
