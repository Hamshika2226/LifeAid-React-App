import { Link } from "react-router-dom";

export default function SignIn() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Sign In</h2>

      <input 
        type="email" 
        placeholder="Enter Email" 
        style={{ padding: "10px", margin: "10px", width: "250px" }} 
      />
      <br />

      <input 
        type="password" 
        placeholder="Enter Password" 
        style={{ padding: "10px", margin: "10px", width: "250px" }} 
      />
      <br />

      <button 
        style={{ padding: "10px 20px", margin: "10px" }}
      >
        Login
      </button>

      <p>
        Don't have an account? <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
}