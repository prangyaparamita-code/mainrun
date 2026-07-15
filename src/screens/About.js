import React from 'react'
import Title from '../components/Title'
const About = () => {
  return (
    <div>
      {/* <Title name = "Prangya paramita Lenka"/>
      <Title contactnumber = "987654321"/>
      <Title schoolname = "NIT"/>
      <Title rollnumber = "123"/>
      <Title collegename="Nalanda"/>
      /////or we can write that */}
      <Title name={'prangya'} contactnumber={'987654321'} schoolname={'nit'} collegename={'nalanda'} rollnumber={'123'}/>
    </div>
    
  )
}

export default About
