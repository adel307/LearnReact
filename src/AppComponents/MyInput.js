import { useState } from "react";

function MyInput () {
    let [InputValue , SetInputValue] = useState("")
    function ChangeInput(event){
        SetInputValue(event.target.value)
    }

    return (
        <input value={InputValue} onChange={ChangeInput}/>
    )
}

export default MyInput ;