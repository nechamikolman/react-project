import { useContext, useState } from "react";
import { RecipeContext } from "../context/RecipeContext";
const Login=()=>{
    const {setUser}=useContext(RecipeContext);
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");

    const handlesubmit=()=>{
        setUser({name,email});
        alert("נשמר בהצלחה!")
    }
return(
    <div>
      <h1>התחברות:</h1>
      <input type="text" placeholder="שם" onChange={(e) => setName(e.target.value)} />
      <input type="email" placeholder="מייל" onChange={(e)=>setEmail(e.target.value)}/>
      <button onClick={handlesubmit}>שמור</button>
    </div>
)
}
export default Login;