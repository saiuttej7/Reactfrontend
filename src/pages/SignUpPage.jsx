import { useState } from "react"; //to store form data
import { useNavigate } from "react-router-dom"; //to redirect to nextpage
import axios from "axios"; //to call springboot

export default function SignupPage(){
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const[password, setPassword] = useState('')

    const navigate = useNavigate()
    async function handleSignUp(e) {
        e.preventDefault()

        try{

            await axios.post('http://localhost:8081/api/v1/users',{
                username,
                email,
                password
            })
            navigate('/login')

        } catch(error){
            alert('signup failed, try again')
        }
    }
    return(
    <div>
        <h1>SignUp</h1>
        <input 
            type ='text'
            value={username}
            placeholder="enter your user name"
            onChange={(e) =>setUsername(e.target.value)}
        />
        <br/>

        <input
        type ='email'
        placeholder="enter your email"
        value={email}
        onChange={(e) =>setEmail(e.target.value)}
        />

        <br/>

        <input
        type = 'password'
        placeholder="enter your password"
        value={password}
        onChange={(e) =>setPassword(e.target.value)}
        />
        <br/>

        <button onClick={handleSignUp}>SignUp</button>
    </div>
    )

    

}