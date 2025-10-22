import React from 'react'

function Bouton(props) {
  return (
    <button className="font-sans font-semibold p-2 rounded-full bg-amber-600 " >{props.label}</button>
  )
}
export default Bouton;