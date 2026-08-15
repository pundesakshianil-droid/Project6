import React from 'react'
import {useLocation} from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
const About = (movie) => {
  let location = useLocation()
  let data = location.state
  console.log(data)
  let nav = useNavigate()
  return (
    <div>
      <img src={data.image.medium} alt="" />
      <h2> name:{data.name}</h2>
      <h3>Language: {data.language}</h3>
      <div>summary: {data.summary}</div>
      <button className="button1" onClick={() => nav('/')}> <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF"><path d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z"/></svg>   Go Back</button>
    </div>
  )
}

export default About