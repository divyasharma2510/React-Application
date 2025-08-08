import React from "react";
import '../App.css';

function  Secondchildcomp({Name, Model, Year, Price, Color}) {
    
    return (
        <div className="Secondchildcomp">
            <h2>Second Child Component</h2>
            <p>Name: {Name}</p>
            <p>Model: {Model}</p>
            <p>Year: {Year}</p>
            <p>Price: {Price}</p>
            <p>Color: {Color}</p>
        </div>
    );
}
export default Secondchildcomp;

