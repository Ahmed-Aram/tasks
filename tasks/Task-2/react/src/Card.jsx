import React from 'react';
import "./App.css"; 
function Card({title, image, description,buttonText}) {
  return (
    <div className='card text-center card-hover' style={{width:'18rem'}}>
        <img src={image} className='card-img-top' alt={title} />
        <div className='card-body'>
            <h5 className='card-title'>{title}</h5>
            <p className='card-text'>{description}</p>
            <button className='btn btn-primary'>{buttonText}</button>
        </div>
    </div>
  );
}

export default Card;
