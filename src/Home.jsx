import React from 'react'
import{useState}from 'react'
import{useEffect}from 'react'
import './Box.css'
import{useNavigate}from 'react-router-dom'
function App() {
  const [search, setSearch]=useState("");
  const[movies,setMovies]=useState([]);
  let nav=useNavigate();
  useEffect(()=>{
    fetch(`https://api.tvmaze.com/search/shows?q=doreamon`)
    .then((response)=>response.json())
    .then((data)=>{setMovies(data) });
  },[])
  function searchMovies(){
    fetch(`https://api.tvmaze.com/search/shows?q=${search}`)
    .then((response)=>response.json())
    .then((data)=>{setMovies(data) });
  }
  function e(event){
    setSearch(event.target.value);
  }
  function aa(movie){
    nav('/About',{state:movie})
  }
  return (
    <div  className='bb'>
       <div classsName='b'>
      <h1  className='a' id='cc'>Movie search..<svg xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="35px" fill="#0c0b0b"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"/></svg> </h1>
      <div className='a'>
      <input type="text"  placeholder="Search movies..." onChange={e}  className='d'/>
      <button className="button" onClick={searchMovies} >    Search</button>
      </div>
      <hr />
      </div>
      <div className="movies">
        {movies.map((movie) => (
          <div className="movie" >
            <div className='a1'>
            <img className='img' src={movie.show.image.medium}/>
            <h2> name:{movie.show.name}</h2>
            <p>Language: {movie.show.language}</p>
            Type: {movie.show.type}<br></br>
             Genres:{movie.show.genres}<br></br>
             Runtime:{movie.show.runtime} minutes <br></br>
             <button className="button1" onClick={() => aa(movie.show)}>View  <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="m560-240-56-58 142-142H160v-80h486L504-662l56-58 240 240-240 240Z"/></svg>  </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
