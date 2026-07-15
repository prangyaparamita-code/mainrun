// import React from 'react'

// const Title = (props) => {   ////we can change the name of props like we can use nit instead of props here..
//   return (
//     <>
//     <h1>{props.name}</h1>
//     <h1>{props.demo}</h1>
//     </>
//   )
// }

//export default Title

////or we can write in the following way

import React from 'react'

const Title = ({name,contactnumber,schoolname,collegename,rollnumber}) => {   ////we can change the name of props like we can use nit instead of props here..
  return (
    <>
    <div>
      <div>
        <div>
          <h1 style={{fontSize: 50, color: "red"}}>{name}</h1>
        </div>
      </div>
    </div>
    <h1 style={{fontSize: 50, color: "red"}}>{contactnumber}</h1>
    <h1 style={{fontSize: 50, color: "red"}}>{schoolname}</h1>
    <h1 style={{fontSize: 50, color: "red"}}>{collegename}</h1>
    <h1 style={{fontSize: 50, color: "red"}}>{rollnumber}</h1>
    </>
  )
}

export default Title
