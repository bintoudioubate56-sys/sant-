import logo from './logo.svg';
import './App.css';
import Accueil from './Pages/Accueil';
import { Routes ,Route} from 'react-router-dom';
import ressources from './Pages/ressources';
import Services from './Pages/Services';
import Header from './Components/header';
import Exercices from './Pages/exercices';
import Ressources from './Pages/ressources';
import Welcome from './Components/welcome';
import User from './Components/user';
import { useState } from 'react';
import Bouton from './Components/bouton';


function App() {
  const [count, setCount]= useState(0);
  return (

  <div className="bg-lime-400 flex flex-col justify-center items-center">
    
    
    {/* <h1 className="text-white font-sans font-semibold text-2xl mb-6">Ma constante : {count}</h1>
    <button onClick={()=>setCount(count + 1)} className="bg-white rounded-full p-1 px-4 font-sans font-semibold m-2 cursor-pointer hover:bg-orange-500 border border-orange-500 ">Incrementer</button>
    <button onClick={()=>setCount(count - 1)} className="bg-white rounded-full p-1 px-4 font-sans font-semibold m-2 cursor-pointer hover:bg-orange-500 border border-orange-500 ">Décrementer</button>
    
     */}
    
    {/* <Header/> */}
    {/* <Welcome name="Moussa"/>
    <Welcome name="Fatma"/>
    <User name="Bintou" age={23}/> */}
    
    
        {/* <Routes>
          <Route path='/' element ={<Accueil/>} />
          <Route path='/services' element ={<Services/>} />
          <Route path='/ressources' element ={<Ressources/>} />
          <Route path='/exercices' element ={<Exercices/>} />
        </Routes> */}

          <button onClick={()=>setCount(count + 1)} className=""> 
                      <h1 className="text-white font-sans font-semibold text-2xl"><Bouton label="Incrementer"/> : {count}</h1>
            </button> 
          
  </div>
    
  
   
  );
}

export default App;
