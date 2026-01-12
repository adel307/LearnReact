import "./MyForm.css"
import { useState } from "react";
function MyForm () 
{
    let [FormInputs,SetFormInputs] = useState({
        name:"",
        email:"",
        age:0,
        GeneralInfo:"",
        IsStudent:false,
        course:"",
        class:null,
    })


    function SaveNameChanges (event) {
        SetFormInputs({...FormInputs,name : event.target.value})
    }

    function SaveEmailChanges (event) {
        SetFormInputs({...FormInputs,email : event.target.value})
    }

    function SaveAgeChanges (event) {
        SetFormInputs({...FormInputs,age : event.target.value})
    }

    function SaveGeneralInfoChanges (event) {
        SetFormInputs({...FormInputs,GeneralInfo : event.target.value})
    }

    function SaveIsStudentChanges(event){
        SetFormInputs({...FormInputs,IsStudent : event.target.checked })
    }

    function SavecourseChanges(event) {
        SetFormInputs({...FormInputs,course : event.target.value })
    }

    function SaveClassChanges(event) {
        SetFormInputs({...FormInputs,class : event.target.value })
    } 

    return (
        <div className="FormContainer">
            <h2 className="FormTitle">User Registration</h2>
            <hr className="TitleDivider" />

            <form
                className="Form"
                onSubmit={(event) => {
                event.preventDefault();
                console.log(FormInputs);
                }}
            >
                {/* Section 1: Personal Details */}
                <div className="FormSection">
                    <div className="InputGroup">
                        <label htmlFor="name">Full Name</label>
                        <input 
                        id="name"
                        type="text" 
                        value={FormInputs.name} 
                        onChange={SaveNameChanges} 
                        placeholder="Enter your name"
                        />
                    </div>
                    <div className="InputGroup">
                        <label htmlFor="email">Email Address</label>
                        <input 
                        id="email"
                        type="email" 
                        value={FormInputs.email} 
                        onChange={SaveEmailChanges} 
                        placeholder="example@mail.com"
                        />
                    </div>
                    <div className="InputGroup">
                        <label htmlFor="age">Age</label>
                        <input 
                        id="age"
                        type="number" 
                        value={FormInputs.age} 
                        onChange={SaveAgeChanges} 
                        />
                    </div>
                    <div className="InputGroup">
                        <label htmlFor="info">General Info</label>
                        <textarea
                        id="info"
                        value={FormInputs.GeneralInfo}
                        onChange={SaveGeneralInfoChanges}
                        placeholder="Tell us about yourself..."
                        />
                    </div>
                </div>
                {/* Section 2: Course Details */}
                <div className="FormSection">
                    <div className="CheckboxGroup">
                        <label className="CheckboxLabel">
                        <input
                            type="checkbox"
                            checked={FormInputs.IsStudent}
                            onChange={SaveIsStudentChanges}
                        />
                        Are you a Student?
                        </label>
                    </div>
                    <div className="RadioSection">
                        <label>Select your Class</label>
                        <div className="RadioGrid">
                        {[1, 2, 3, 4].map((num) => (
                            <label key={num} className="RadioLabel">
                            <input
                                type="radio"
                                value={num}
                                checked={FormInputs.class === String(num)}
                                onChange={SaveClassChanges}
                            />
                            <span>{num}</span>
                            </label>
                        ))}
                        </div>
                    </div>
                    <br></br>
                    <div className="InputGroup">
                        <label htmlFor="course">Select your Course</label>
                        <select id="course" value={FormInputs.course} onChange={SavecourseChanges}>
                        <option value="Frontend">Frontend</option>
                        <option value="Backend">Backend</option>
                        <option value="Databases">Databases</option>
                        </select>
                    </div>
                    <button type="submit" className="SubmitBtn">Submit Application</button>
                    
                </div>
                
            </form>
        </div>
    )
}

export default MyForm ;