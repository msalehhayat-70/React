import React from 'react'
import Card from './components/card'
const App = () => {
  return (
    <div className='container'>
      <Card user='saleh' age='18' img="https://images.unsplash.com/photo-1751097006268-ae4601fcb117"/>
    <Card user='Ali' age='19' img="https://media.istockphoto.com/id/673444146/photo/diamond.jpg?s=1024x1024&w=is&k=20&c=OxQomO02J7eBiWnFM_GFuGs6oeEwclGdTKrwC6g1u3U="/>
    </div>
  )
}

export default App