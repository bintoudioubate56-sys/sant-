import React from 'react'
import {Link} from 'react-router-dom';

function Header() {
  return (
    <div >
      
        
        <nav className="flex justify-between bg-rose-300 ">
          <div>
           <img src="./kendeya.png" alt="" />
         </div>
            <div className="flex gap-4 text-white  p-2 cursor-pointer hover:text-white">
            <Link to="/">Accueil</Link>
            <Link to="/services">Services</Link>
            <Link to="/exercices">Exercices</Link>
            <Link to="/ressources">Ressources</Link>
            </div>
            <div className="flex gap-4 text-white"><button className="rounded-lg p-2 hover:bg-pink-800 cursor-pointer hover:text-white">Connexion</button>
              <button className="rounded-lg p-2 hover:bg-pink-800 cursor-pointer hover:text-white">S'inscrire</button>
            </div>
        </nav>
        
    </div>
  );
}

export default Header;