import React from 'react'
import Header from './ui/Header'
import Home from './components/Home'


const App = () => {
  return (
    <div className="bg-white">
      <div className='  bg-white h-10 '>
        <Header className="homeContainer"/>
      </div>
      <div className='h-screen w-full bg-white-400'>
        <Home />
      </div>
    </div>
  );
}

export default App
