import React, {useState, useContext} from "react";
import {AuthContext} from "../context/AuthContext";

function Login(){
    const [name, setName] = useState("");
    const {Login} = useContext{AuthContext};
}

const handleSubmit=(e) => {
    e.preventDefault();
    if(name.trim()){
        login(name);
        setName("");
    }
}

return(
    <form onSubmit = { handleSubmit} style={{marginTop:"20px"}}>
        <input type="text" placeholder="Enter user name"
    </form>
)