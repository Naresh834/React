//let [user,setName]=useState("Naresh")
//<button className='bg-red-300' onClick={()=>setName("Suresh")}>Change name</button>

/* Refrence varible ke case me

//Error dega <button onClick={()=>setName(user.name="Suresh")}>Change name</button>

//change ho chuka hai render hote hi dikhega  <button className='bg-red-300' onClick={()=>{user.name="Suresh"}}>Change name</button>
//kyonki object refrence type hai issliye(naya object setName dene par refrence hi change ho jayega)
//iss karan same object type ka set function me pass karne par bhi har baar rendring(obj naya banta hai)
//too obje ki value onclick pe function laga ke update kar do 
//updated value lexical scope me padi rahegi 
//render hote hi lexical scope wali value update hojayegi

const App = () => {
let [user,setName]=useState({
      name:"Naresh",
    })
  let [count,setCount]=useState(0)
  return (
    <div className=''>
      <h1 className='font = bold text-5xl my-5'>name is - {user.name}</h1>
      <h1 className='font = bold text-5xl my-10' >Count is - {count}</h1>
      <button className='bg-red-300 mr-5' onClick={()=>setCount(count+1)}>increment</button>
      <button className='bg-red-300' onClick={()=>{user.name="Suresh"}}>Change name</button>
    </div>
  )
}

export default App
*/



/*Work properly
<button className='bg-red-300 mr-5' onClick={()=>setNum(num+1)}>Change name</button>
<button className='bg-red-300 ' onClick={()=>setCount(count+1)}>increment</button>
*/

/*Value not change {ordinary varible}   {event khatam hote hi local varible destory}

isme react ko pata hi nahi chala ki ordinary varible change hu 
<button className='bg-red-300 mr-5' onClick={()=>{num++}}>Change name</button>

lekin jab increment par clickkarne par page rerender hua tab varible destore ho ga
<button className='bg-red-300 ' onClick={()=>setCount(count+1)}>increment</button>
*/