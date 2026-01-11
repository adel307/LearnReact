import { useState } from "react";
import Button from './AppComponents/MyButton';
import MyInput from './AppComponents/MyInput';
import MyForm from "./AppComponents/MyForm";
import logo from './logo.svg';
import './App.css';

function App() {

  let [Link,SetLink] = useState("Learn React");

  function ChangeLink () {
    if (Link === "Learn React"){
      SetLink("Tarmeez React Course")
    }
    else{
      SetLink("Learn React")
    }
  }

  function LinkButton (){
    return (
        <div className={"LinkDiv"}>
            <button onClick = {ChangeLink}>Change link</button>
            <a
                className="App-link"
                href="https://reactjs.org"
                target="_blank"
                rel="noopener noreferrer"
            >
                {Link}
            </a>
        </div>
    )
  }

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>Edit src/App.js and save to reload.</p>
        <div className="StatsDiv">
          <MyInput/>
          <div className="FormAndButtonsDiv">
            <MyForm/>
            <div className={"ButtonsDiv"}>
                <Button/>
                <LinkButton/>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;
