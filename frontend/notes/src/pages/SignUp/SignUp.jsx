import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './SignUp.css'; 
const SignUp = () => {
  const navigate = useNavigate();
  const [nom, setNom]= useState('');
  const[prenom, setPrenom] = useState('');
  const[dateNaissance, setDateNaissance] = useState('');
  const [Email, setEmail] = useState("");
  const[telephone,setTelephone] = useState("")
  const [password, setPassword] = useState("");
  const [_error, setError] = useState('');

  const handleEmailChange=(e)=>{
    setEmail(e.target.value);
  }

    const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleTelephoneChange=(e)=>{
    const value=e.target.value;
    if(/^\d*$/.test(value)) {
      setTelephone(value);
  }
}

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Nom:", nom);
    console.log("Prénom",prenom);
    console.log("Date de naissance",dateNaissance);
    console.log("Email:", Email);
    console.log("Telephone",telephone)
    console.log("Password:", password);
    if( !prenom || !dateNaissance){
      alert("veuillez remplir tous les champs");
      return;
    }
    if(!nom){
      setError("please enter your name");
      return;
    }
    if(!validateEmail(Email)){
      setError("please enter a valid email");
      return;
    }
    if(!password){
      setError("please enter  your password");
      return;
    }

    try{
      const response=await fetch("http://localhost:8080/api/users/add",{
        method:"POST",
        headers:{
          "Content-Type":"application/json",
        },
        body:JSON.stringify({
          nom,
          prenom,
          dateNaissance,
          email:Email,
          telephone,
          password

        }),
      });

      if(response.ok){
        alert("Inscription réussie !")
        navigate("/login");
      }else{
        const data=await response.json();
        setError(data.message ||"erreur lors de l'inscription.");
      }
    } catch (error) {
        console.error("Erreur lors de l'envoi :", error);
        setError("Erreur de communication avec le serveur.");
  };
    


    localStorage.setItem("user", Email);
    alert("Inscription réussie");
    navigate("/login");
  };

  return (
    <div className="container">
      <h2>Inscription</h2>
      <div className="log">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nom"
            className="log-input"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
          />
          <input
            type="text"
            placeholder="Prénom"
            className="log-input"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
          />
          <input
            type="date"
            placeholder="Date de naissance"
            className="log-input"
            value={dateNaissance}
            onChange={(e) => setDateNaissance(e.target.value)}
          />
          <input
            type="text"
            placeholder="Email"
            className="log-input email-input"
            value={Email}
            onChange={handleEmailChange}
          />
          <input
            type="tel"
            placeholder="telephone"
            className="log-input"
            value={telephone}
            onChange={handleTelephoneChange}
            maxLength="8"
          />
          <input
            type="password"
            placeholder="Password"
            className="log-input password-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">S'inscrire</button>
          <p className="LoginUp"> already have an account?{" "}
            <Link to="/Login" className ="font-medium "> 
            Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
