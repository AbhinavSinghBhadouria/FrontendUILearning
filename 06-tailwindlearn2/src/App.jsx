import React from 'react'
import Section1 from './components/Section1/Section1.jsx'
import Section2 from './components/Section2/Section2.jsx'
import Atulya from './assets/Atulya.png'

const users=[
  {
    img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZW1wbG95ZWV8ZW58MHx8MHx8fDA%3D',
    intro:'I am a computer science student focused on full stack development, problem solving, and building scalable, user centric applications systems.',
    tag:'Satisfied'
  },
  {
    img:'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZW1wbG95ZWV8ZW58MHx8MHx8fDA%3D',
    intro:'Passionate engineering student with strong foundations in programming, databases, and web technologies, aiming to deliver efficient real world solutions globally.',
    tag:'Underserved'
  },
  {
    img:'https://images.unsplash.com/photo-1624237326876-90ebbdf28e59?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fEVtcGxveWV8ZW58MHx8MHx8fDA%3D',
    intro:'Motivated computer engineering learner specializing in software development, data structures, and modern frameworks to create impactful digital products for users.',
    tag:'Underbanked'
  },
  {
    img:'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGVtcGxveWVlfGVufDB8fDB8fHww',
    intro:'Aspiring software developer with a passion for coding, algorithms, and building innovative applications that solve real world problems effectively.',
    tag:'Unbanked'
  },
  {
    img:Atulya,
    intro:'Enthusiastic computer science student skilled in programming, web development, and database management, eager to contribute to cutting edge tech solutions.',
    tag:'Lovedone'
  }
]
const App = () => {
  return (
    <div>
      <Section1 users={users}/>
      <Section2/>
      </div>
  )
}

export default App