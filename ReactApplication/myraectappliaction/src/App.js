import react from 'react';
import './App.css';
import Samplecomp from './componentdata/Samplecomp';
import Menucomp from './componentdata/Menucomp';
import Imagecomp from './componentdata/Imagecomp';
import Childcomp from './componentdata/Childcomp';
import Secondchildcomp from './componentdata/Secondchildcomp';
import Showproductlistgrid from './componentdata/Showproductlistgrid';
function App() {
  const name="Udayasree";
  const Userdetails = {
    Name: "Udayasree",
    Age: 20,
    Location: "Hyderabad",
    Occupation: "Pursuing Undergraduation"
  };
  const bikedetails = {
    Name: "Royal Enfield",
    Model: "Super Meteor",
    Year: 2023,
    Price: 150000,
    Color: "Black"
  };
  return (
    <div className="App">
      <h1>Welcome to StyleInsta Shopping</h1>
      <h3>Welcome {name}</h3>
      {/*<Samplecomp/>*/}
      <Menucomp/>
      <br></br>
      <Imagecomp/>
      <Childcomp 
      Name ={Userdetails.Name}
      Age ={Userdetails.Age}
      Location={Userdetails.Location}
      Occupation={Userdetails.Occupation}/>
      <Secondchildcomp 
        Name = {bikedetails.Name}
        Model ={bikedetails.Model}
        Year = {bikedetails.Year}
        Price ={bikedetails.Price}
        Color ={bikedetails.Color}/>
        <Showproductlistgrid/>
      </div>
  );
}

export default App;

 