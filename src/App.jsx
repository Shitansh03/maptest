import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import './App.css'
import './index.css'

const App = ()=>{

  const[cards, setCards] = useState([]);

  const fetchCards = async ()=>{
    let ssw = await fetch("https://fake-json-api.mock.beeceptor.com/users")
    let hsw = await ssw.json()
    setCards(hsw)
    console.log(cards)
  }

  useEffect(()=>{
    fetchCards()
  },[])

  return(
    <div style={{display:"flex", alignItems:"center", justifyContent:"space-evenly",width:"100%"}}>
      <div className="cardsBlock" style={{display:"flex", gap:"20px", flexWrap:"wrap"}}>
        {cards.map((currentCard)=>{
          return <div className="presentCard" key={currentCard.id} style={{backgroundColor:"black", color:"white",border:"5px solid aqua",}}>
            <img src={currentCard.photo} className="cardPhoto" style={{margin:"20px", border:"5px solid red"}}></img>
            <div className="cardsDetail" style={{margin:"15px 15px",}}>
              <div className="nameAndCountry" style={{display:"flex", justifyContent:"space-between"}}>
                <p>{currentCard.name}</p>
                <p>{currentCard.country}</p>
              </div>
              <p>{currentCard.email}</p>
              <p>{currentCard.company}</p>
            </div>
          </div>
        })}
      </div>
    </div>
  )
}
export default App