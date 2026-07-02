import React, {userContext} from "react";
import {AuthContext} from "../context/AuthContext";

function Dashboard(){
    const {user} = useContext(AuthContext);

    return(
        <div style={{ margin:"20px"}}>
            {user ? (<h3>You are Logged in as {user} </h3>):(
                <h3>Pleace login access to dashboard</h3>
            )}
        </div>
    )
}

export default Dashboard;