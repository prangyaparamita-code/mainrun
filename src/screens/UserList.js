import React from 'react'

const UserList = () => {
    let data=[
        {
            name: "prangya",
            email: "gfrrgssuh@gmail.com",
            rollno: 12
        },
        {
            name: "payal",
            email: "payal@gmail.com",
            rollno: 13
        },
        {
            name: "swapna",
            email: "swapna@gmail.com",
            rollno: 15
        },
        {
            name: "panda",
            email: "panda@gmail.com",
            rollno: 14
        },
        {
            name: "seema",
            email: "seema@gmail.com",
            rollno: 16
        },
        {
            name: "nothing",
            email: "nothing@gmail.com",
            rollno: 17
        }
    ]
  return (
    <div>
      {data.map(({name,email}) => {
        return(
            <div>
                <h1>{name}</h1>
                <p>{email}</p>
            </div>
        )
      })}
    </div>
  )
}

export default UserList
