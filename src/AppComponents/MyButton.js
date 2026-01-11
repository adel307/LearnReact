import { useState } from "react";
import "./MyButton.css";

function Button (){
    let [name,SetName] = useState("adel");

    function ButtonFunc (){
        if (name === "adel"){
            SetName("Adel101");
        }
        else{
            SetName("adel");
        }
        
    }
    return (
        <div className="MyButton">
            <button onClick = {ButtonFunc}> click here </button>
            <p>{name}</p>
        </div>
    )
}

export default Button ;