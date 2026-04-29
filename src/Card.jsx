import React, { useState } from "react";

export default function Card(props){
    const[producs, setproducts]=useState([]);
    
    return(
      <div className="card" 
      style={{ width: "18rem" }}>
          <img src={props.thumbnail} className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title">{props.tittle}</h5>
            <p className="card-text"></p>
            <a href="#" className="btn">{props.price}</a>
            <b className="b ms-5 py-2 ">{props.rating}</b>
          </div>
        </div>    
    )
}