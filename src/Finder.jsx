import React, { useEffect, useState } from 'react'
import './Finder.css'
import DishCard from './DishCard'
import VideoCard from './VideoCard'

export default function Finder() {
    const apikey="964d20827f6f452e98aa1d9e5d7ff7dd"
    
    const[recipie,setRecipie]=useState("")
    const[dishes,setDishes]=useState([])
   

   
      
    function handleChange(event){
        setRecipie(event.target.value)
    }
  
    async function findRecipie(recipie){
        const respose=await fetch(`https://api.spoonacular.com/food/videos/search?apiKey=${apikey}&query=${recipie}&number=9`);
        const data =await respose.json()
        console.log(data)
        setDishes(data.videos)
    }
    // useEffect(()=>{
    //   findRecipie("chicken");
    // },[])

  return (
    <>
      <div className="app-container">
        <span className='title'>Recipe Finder</span>
        <div className="recipie">
          <input type="text" value={recipie} onChange={handleChange} placeholder='Enter the dish '/>
          <i onClick={findRecipie} className="fa-solid fa-magnifying-glass"></i>
        </div>
        <div className="dishes">
          {recipie.length > 0 ?
           dishes.map((dish,index) => <VideoCard key={index} dish={dish}/>)
          : null 
          }
        </div>
      </div>
    </>
  )
}
