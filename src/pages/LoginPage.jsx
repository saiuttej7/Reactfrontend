import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function LoginPage(){
    const[email, setEmail]=useState('')
    const[password, setPassword]=useState('')
    const navigate = useNavigate()

    async function login(e) {
        e.preventDefault()
        try{
           const response = await axios.post('http://localhost:8081/api/v1/auth/login', { email, password })
           localStorage.setItem('token', response.data.accessToken)
            navigate('/dashboard')
        }catch(error){
            alert('login failed')
        }
        
    }
    return(
        
        <div>
            <h2>Login Page</h2>
            <input
                type='text'
                value={email}
                placeholder="enter your email"
                onChange={(e)=>setEmail(e.target.value)}
            />
            <br/>
            <input
            value={password}
            type='password'
            placeholder="password"
            onChange={(e) =>setPassword(e.target.value)}
            />
            <br/>

            <button onClick={login}>submit</button>
        </div>
    )

}