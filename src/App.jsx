import { useState } from 'react' 
import axios from 'axios';
export default function App() {
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');

 async function handleSubmit() {
    try{
      const response = await axios.post('http://localhost:8081/api/v1/auth/login', {
        email: email,
        password: password
      })

    const token = response.data.accessToken;
    console.log(token);
    localStorage.setItem('token', token);
    alert('Login successful!');
  }
    catch (error) {
      console.error('login failed:', error);
      alert('Login failed. Please check your credentials and try again.');
    }
 }

     return (
    <div>
      <h1>Sign Up</h1>
      <input
        type = "text"
        value = {email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
      />
      <br />
      <input
        type = "password"
        placeholder='Enter your password'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />

      <input
        type = "text"
        value = {username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder='Enter your username'
      />
      <br/>
      <button onClick={handleSubmit}> Submit </button>
    </div>
    
  )
}

