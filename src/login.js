import { useState } from "react";
export default  function Login(){
     const [email,setEmail]=useState("");
     const [password,setPassword]=useState("");
     const [message,setMessage]=useState("")
     function signinHandler(){
        setMessage("Loading....")
        if(email==='abi@gmail.com' && password==='aaa@1234'){
           setTimeout(()=>{
             setMessage("Successfully logged in")
           },3000) 
         
        }
        else{
            setTimeout(()=>{
                setMessage("Invalid credencials")
            },1000)
            
        }
     }
    return (
        <div>
           
            <h1>Login</h1>
            <input type= "text" placeholder="Email" onChange={(e)=>setEmail(e.target.value)}/><br/><br/>
            <input type ="password" placeholder="password" onChange={(e)=>setPassword(e.target.value)}/>
            <br/><br/>
            <button onClick={signinHandler}> Signin</button>
            {message && <p>{message}</p>}
        </div>
    )
}