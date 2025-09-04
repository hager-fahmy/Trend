import Movie from '../Movie/Movie'
import Tv from '../Tv/Tv'

export default function Home() {
  return <>
  <div className='bg-dark'>
    <div className="container">
    <div className="row">
            <Movie/>
        <Tv/>
    </div>
    </div>
  </div>
  </>
}
