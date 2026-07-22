import React, { useState } from 'react'
import Nav from './components/Nav'
import Form from './components/Form'
import Card from './components/Card'

const App = () => {

  console.log("App is rendring...")
  let [toggle,setToggle] = useState(true)
  let [users,setUsers] = useState([])
  let [editIndex,setEditIndex] = useState(null)
  

  let updateUser=(indexu)=>{
     console.log("hey i am updated",indexu)
     setEditIndex(indexu)
     setToggle(true)
  }
   

  let deleteUser =(indexD)=>{
      let newUsers = users.filter((elem,index)=>index!==indexD)
      setUsers(newUsers)
  }
return (
    <div className='h-screen p-4 bg-white flex flex-col gap-2'>
        <Nav setToggle={setToggle}/>
        {
        toggle ? 
        (
        <div className='h-screen  rounded flex items-center justify-center bg-[#3e3e3e]'> 
          <Form setToggle={setToggle} setUsers={setUsers} users={users} editIndex={editIndex} />
         </div>
        ) : 
        (
         <div className='h-screen  flex flex-wrap gap-6 rounded bg-[#3e3e3e] p-2'>
           {
              users.map((elem,index)=><Card setToggle={setToggle} setUser={setUsers}  user={elem} indexD={index} del={deleteUser} upd={updateUser} key={index}/>)
           }
        </div>
        ) 
         
        }
    </div>
  )
}

export default App
