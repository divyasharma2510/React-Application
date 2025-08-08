import react from "react";
import '../App.css';
function Samplecomp(){
    const name="Udayasree";
    const age= 20;
    return (
        <div className="IfconditionApp">
        <h1>Welcome to MRECW, {name}</h1>
        {age >= 18 ? (
            <h2>You are eligible to vote</h2>
        ) : (
            <h2>You are not eligible to vote</h2>
        )}
        </div>
    );  
}
export default Samplecomp;