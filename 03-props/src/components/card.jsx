import React from 'react'

const card = (props) => {
  console.log(props.user)
  return (
    <div className="card">
        
        {/* Replace with a DIRECT image URL (jpg/png). Pixabay photo page URLs won’t display in <img>. */}
        <img src={props.img} alt="profile" />
        <h1>{props.user}</h1>
        <h4>{props.age}</h4>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, totam.</p>
        <button>View Profile</button>
    </div>
  )
}

export default card