import { useState } from 'react'
import './App.css'

function Form() {
  const [Input, setInputs] = useState({
    username : '',
    email : '',
    password : '',
    cpassword : ''
  })
  // Store submitted users
  const [users,setUsers] = useState([])


  const handleSubmit = (e)=>{
    e.preventDefault()

    if (Input.password !== Input.cpassword) {
    alert("Password is not matching")
    return
  }else{
    alert("Form Submitted")
    
  }
  

    setUsers([...users,Input])

    console.log("Stored User :", Input)

    //Clear the form
    setInputs({
      username : '',
      email : '',
      password : '',
      cpassword : ''
    })
  }
  const handleChange = (e) =>{
    const name = e.target.name;
    const value = e.target.value;
    setInputs({...Input,[name]:value})
  }
  return (
    <>
      <div className='container'>
        <h1>Form Validation</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username">Username</label><br/>
            <input type="text" pattern='^[A-Za-z0-9].{2,16}' placeholder='Username' 
            name='username'
            value={Input.username}
            onChange={handleChange}
            required
            /><br/> <span>Username Should have 3-16 characters</span>
          </div>

          <div>
            <label htmlFor="email">Email</label><br/>
            <input type="email" placeholder='Email ID' 
            name='email'
            value={Input.email}
            onChange={handleChange}
            required
            /> <br/> <span>Enter a valid Email ID</span>
          </div>

          <div>
            <label htmlFor="Password">Password</label><br/>
            <input type="password" pattern='(?=^.{8,16}$)((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$' placeholder='Password' 
            name='password'
            value={Input.password}
            onChange={handleChange}
            required
            /><br></br><span>Password must have minimum 8 characters and Include atleast 1 uppercase,1 digit and 1 special character</span>
          </div>

          <div>
            <label htmlFor="Password">Confirm Password</label><br/>
            <input type="password" pattern='{input.password}' placeholder='Confirm Password' 
            name='cpassword'
            value={Input.cpassword}
            onChange={handleChange}
            required
            /> <br/><span> Password is not matching</span>
          </div>
          <div>
            <button type='submit'>Submit</button>
          </div>
        </form>
        

        {users.map((user,index)=> (
          <div key={index}> 
            {/* <p>Username: {user.username}</p>
            <p>Email: {user.email}</p> */}
          </div>
        ))}
      </div>
    </>
  )
}

export default Form
