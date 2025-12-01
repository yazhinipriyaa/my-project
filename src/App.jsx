import React, {useState} from "react";
import "./index.css";
function App() {
  const [email,setemail]=useState("");
  const [password,setpass]=useState("");
  const[msg,setmsg]=useState(" ");
  const[ShowPass,setShowPass]=useState("");
  
  const correctemail="yazhini@gmail.com";
  const correctpass="yazhu01";
  function HandleLogin(e){
    e.preventDefault();
    if(email==correctemail && password==correctpass){
      setmsg("Login successfull");
    }
    else{
      setmsg("Login Unsuccessfull");
    }

  }
  return(
    
    <div className="container">
      <div className="loginbox">
        <p className="link">Linked </p>

    <div className="text">
    <p className="custom">Discover what your</p>
    <p className="custom">network can do for you</p>
    </div>
    
    <form onSubmit={HandleLogin}>
    

      <input type="email" className="enter" placeholder="email" value={email}  onChange={(e) => setemail(e.target.value)} />
      <br/>
      <div className="password-wrapper">
      <input type={ShowPass?"text":"password"} className="enter"placeholder="password" value={password}  onChange={(e) => setpass(e.target.value)} /><br/>
      <button className="show-btn" type ="button" onClick={(e)=>setShowPass(!ShowPass)}>
        {ShowPass?"Hide":"Show"}
      </button>
      </div>
      <p class="pass">Forget password?</p>
      <button className="login-btn" type="submit">sig in</button>
     <p class="or"><span>or</span></p>
     <p class="first">By clicking continue,you agree to Linked in's</p>
     <p className="second">User Agreement Privacy</p>
     <br></br>
     <div class ="para">
       <p className="third">Policy</p>
     <p className="four">and</p>
     <p className="five">Cookie Policy</p>
     </div>
     


      
      
      
      
      </form>
      <p>{msg}</p>
    </div>
    </div>
  );

}
export default App;

