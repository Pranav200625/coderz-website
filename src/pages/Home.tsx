import { useRef } from "react";
import "./Home.css";
import logo from "../assets/logo.png";
import Navbar from "../assets/components/Navbar";
import { useNavigate } from "react-router-dom";


function Home() 
{
  
  const navigate = useNavigate();
  
  const HomeRef = useRef<HTMLDivElement | null>(null);
  return (
    
    <div className="home" ref={HomeRef}>
      <Navbar />
      

     <img src={logo} className="app-logo" alt="company logo" />

     <h1>Welcome to My Website!!</h1>
     <h1>This is a simple React home page.</h1>

     <h1>
          Build fast, modern <br />
          and beautiful web apps <br />
          using React.
      </h1>

  <button onClick={() => navigate("/services")}>Get Started</button>

    </div>
  );
}


export default Home;

