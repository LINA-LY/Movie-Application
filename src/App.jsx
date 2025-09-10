import React, { useEffect, useState } from 'react'
import Search from './components/Search'

const API_BASE_URL = 'https://api.themoviedb.org/3';

const API_KEY = import.meta.env.VITE_API_KEY;

const API_OPTIONS = {
  methode: 'GET',
  headers: {
    accept: 'application.json',
    Authorization: `Bearer ${API_KEY}`
  }
}

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const [errorMessage, setErrorMessage] = useState('');

  const fetchMovies = async () => {
    try{

    } catch (error) {
      console.error(`Error fetching movies: ${error}`);
      setErrorMessage('Error fetching movies please try again later.')
    }
  }

useEffect( () => {

}, []);

  return (
    <main>
      <div className='pattern'>
      <div className='wrapper'>
      <header>
      <img src="./hero.png" alt="Hero Banner"></img>
        <h1>Find <span className='text-gradient'>Movies </span> You'll Enjoy Without the Hassle</h1>
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
      
      </header>
       <section className='all-movies'>
         
       </section>
      
      </div>

      </div>
      
    </main>
  )
}
 
export default App