import React from 'react'

const Register = () => {
    function handleRegister(event){
        event.preventDefault()  ////it handles the auto reload case
        console.log("hello world")
    }
    let age = 26 
    const email="zxcvbnm@gmail.com"
  return (
    <form>
        {age > 18 && email==="zxcvbnm@gmail.com" ?(
        <div>
        <input type='email' placeholder='Enter email'></input>
        <button onClick={handleRegister}>Submit</button>
        </div>
    ):(
      <p>Now you are underage for this</p>
    )}
    </form>
  ) 
}

export default Register
