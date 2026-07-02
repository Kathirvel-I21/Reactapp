import React from "react";
import {AuthProvider} from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
    return(
        <AuthProvider>
            <Navabar>
                <div style={{ padding:"20px"}}>
                    <Login/>
                    <Dashboard/>
                </div>
            </Navabar>
        </AuthProvider>
    );
}

export default App;