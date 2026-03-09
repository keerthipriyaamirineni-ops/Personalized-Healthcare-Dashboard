import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {

/* LOGIN */
const [isLoggedIn,setIsLoggedIn]=useState(false);
const [mobile,setMobile]=useState("");
const [otp,setOtp]=useState("");
const [generatedOtp,setGeneratedOtp]=useState("");

/* PATIENTS */
const [patients,setPatients]=useState([]);
const [name,setName]=useState("");
const [age,setAge]=useState("");
const [disease,setDisease]=useState("");
const [doctor,setDoctor]=useState("");

/* SEARCH */
const [searchTerm,setSearchTerm]=useState("");

/* REMINDERS */
const [reminders,setReminders]=useState([]);
const [medicine,setMedicine]=useState("");
const [time,setTime]=useState("");

/* BMI */
const [weight,setWeight]=useState("");
const [height,setHeight]=useState("");
const [bmi,setBmi]=useState("");
const [bmiStatus,setBmiStatus] = useState("");

/* VITALS */
const [bp,setBp]=useState("");
const [sugar,setSugar]=useState("");
const [heartRate,setHeartRate]=useState("");
const [vitals,setVitals]=useState([]);

/* APPOINTMENTS */
const [appointments,setAppointments]=useState([]);
const [appointmentDoctor,setAppointmentDoctor]=useState("");
const [appointmentDate,setAppointmentDate]=useState("");
const [appointmentPatient,setAppointmentPatient]=useState("");

/* ALARM SOUND */
const alarm = useRef(
 new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg")
).current;

/* REMINDER CHECK */
useEffect(()=>{

const timer=setInterval(()=>{

const now=new Date();
const hours=now.getHours();
const minutes=now.getMinutes();

const currentTime=`${hours.toString().padStart(2,"0")}:${minutes
.toString()
.padStart(2,"0")}`;

reminders.forEach((r)=>{

if(r.time===currentTime){
alarm.play();
}

});

},60000);

return ()=>clearInterval(timer);

},[reminders,alarm]);

/* OTP */
const sendOtp=()=>{

if(mobile.length===10){

const newOtp=Math.floor(1000+Math.random()*9000).toString();
setGeneratedOtp(newOtp);
alert("Your OTP is "+newOtp);

}

};

const verifyOtp=()=>{

if(otp===generatedOtp){
setIsLoggedIn(true);
}else{
alert("Invalid OTP");
}

};

const logout=()=>{
setIsLoggedIn(false);
setMobile("");
setOtp("");
};

/* ADD PATIENT */
const addPatient=()=>{

if(name==="") return;

const newPatient={
name,
age,
disease,
doctor
};

setPatients([...patients,newPatient]);

setName("");
setAge("");
setDisease("");
setDoctor("");

};

const deletePatient=(index)=>{
const updated=patients.filter((_,i)=>i!==index);
setPatients(updated);
};

/* BMI */
const calculateBMI=()=>{

if(weight && height){

const h=height/100;
const result=(weight/(h*h)).toFixed(2);

setBmi(result);

if(result<18.5){
setBmiStatus("Underweight");
}else if(result<25){
setBmiStatus("Healthy");
}else if(result<30){
setBmiStatus("Overweight");
}else{
setBmiStatus("Obese");
}

}

};

/* ADD REMINDER */
const addReminder=()=>{

if(medicine==="" || time==="") return;

const newReminder={
medicine,
time
};

setReminders([...reminders,newReminder]);

setMedicine("");
setTime("");

};

/* ADD VITALS */
const addVital=()=>{

if(bp===""||sugar===""||heartRate==="") return;

const newVital={
bp,
sugar,
heartRate,
time:new Date().toLocaleString()
};

setVitals([...vitals,newVital]);

setBp("");
setSugar("");
setHeartRate("");

};

/* ADD APPOINTMENT */
const addAppointment=()=>{

if(appointmentPatient==="" || appointmentDoctor==="" || appointmentDate==="") return;

const newAppointment={
appointmentPatient,
appointmentDoctor,
appointmentDate
};

setAppointments([...appointments,newAppointment]);

setAppointmentPatient("");
setAppointmentDoctor("");
setAppointmentDate("");

};

/* LOGIN PAGE */
if(!isLoggedIn){

return(

<div className="login">

<h2>Healthcare Login</h2>

<input
type="text"
placeholder="Enter Mobile Number"
value={mobile}
onChange={(e)=>setMobile(e.target.value)}
/>

<button onClick={sendOtp}>Send OTP</button>

<input
type="text"
placeholder="Enter OTP"
value={otp}
onChange={(e)=>setOtp(e.target.value)}
/>

<button onClick={verifyOtp}>Login</button>

</div>

);

}

/* DASHBOARD */
return(

<div className="container">

<h1>Personalized Healthcare Dashboard</h1>

<button onClick={logout}>Logout</button>

<h2>Dashboard Stats</h2>

<div className="stats">

<div className="card">Total Patients: {patients.length}</div>
<div className="card">Today's Reminders: {reminders.length}</div>
<div className="card">Doctors Available: 3</div>

</div>

<h2>Add Patient</h2>

<input
placeholder="Patient Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<input
placeholder="Age"
value={age}
onChange={(e)=>setAge(e.target.value)}
/>

<input
placeholder="Disease"
value={disease}
onChange={(e)=>setDisease(e.target.value)}
/>

<select
value={doctor}
onChange={(e)=>setDoctor(e.target.value)}
>

<option value="">Select Doctor</option>
<option>Dr. Smith</option>
<option>Dr. John</option>
<option>Dr. Priya</option>
<option>Dr. Rishi</option>
<option>Dr. Surya</option>
<option>Dr. Vikram</option>
<option>Dr. Sruthi</option>
<option>Dr. Bharadh</option>
<option>Dr. Chaitanya</option>
<option>Dr. Harsh</option>
<option>Dr. Sindhu</option>
<option>Dr. Saranya</option>
<option>Dr. Nihal</option>


</select>

<button onClick={addPatient}>Add Patient</button>

<h2>Search Patient</h2>

<input
placeholder="Search by name"
value={searchTerm}
onChange={(e)=>setSearchTerm(e.target.value)}
/>

<h3>Patient List</h3>

{patients
.filter((p)=>p.name.toLowerCase().includes(searchTerm.toLowerCase()))
.map((p,index)=>(

<div key={index} className="card">

<p>Name: {p.name}</p>
<p>Age: {p.age}</p>
<p>Disease: {p.disease}</p>
<p>Doctor: {p.doctor}</p>

<button onClick={()=>deletePatient(index)}>Delete</button>

</div>

))}

<h2>BMI Calculator</h2>

<input
placeholder="Weight (kg)"
value={weight}
onChange={(e)=>setWeight(e.target.value)}
/>

<input
placeholder="Height (cm)"
value={height}
onChange={(e)=>setHeight(e.target.value)}
/>

<button onClick={calculateBMI}>Calculate BMI</button>

{bmi &&(

<div className="card">

<p>BMI: {bmi}</p>
<p>Status: {bmiStatus}</p>

</div>

)}

<h2>Medicine Reminder</h2>

<input
placeholder="Medicine Name"
value={medicine}
onChange={(e)=>setMedicine(e.target.value)}
/>

<input
type="time"
value={time}
onChange={(e)=>setTime(e.target.value)}
/>

<button onClick={addReminder}>Add Reminder</button>

{reminders.map((r,i)=>(

<div key={i} className="card">

<p>{r.medicine}</p>
<p>{r.time}</p>

</div>

))}

<h2>Health Vitals</h2>

<input
placeholder="Blood Pressure"
value={bp}
onChange={(e)=>setBp(e.target.value)}
/>

<input
placeholder="Sugar Level"
value={sugar}
onChange={(e)=>setSugar(e.target.value)}
/>

<input
placeholder="Heart Rate"
value={heartRate}
onChange={(e)=>setHeartRate(e.target.value)}
/>

<button onClick={addVital}>Add Vitals</button>

{vitals.map((v,i)=>(

<div key={i} className="card">

<p>BP: {v.bp}</p>
<p>Sugar: {v.sugar}</p>
<p>Heart Rate: {v.heartRate}</p>
<p>{v.time}</p>

</div>

))}

<h2>Doctor Appointment Booking</h2>

<input
placeholder="Patient Name"
value={appointmentPatient}
onChange={(e)=>setAppointmentPatient(e.target.value)}
/>

<select
value={appointmentDoctor}
onChange={(e)=>setAppointmentDoctor(e.target.value)}
>

<option value="">Select Doctor</option>
<option>Dr. Smith</option>
<option>Dr. John</option>
<option>Dr. Priya</option>
<option>Dr. Rishi</option>
<option>Dr. Surya</option>
<option>Dr. Vikram</option>
<option>Dr. Sruthi</option>
<option>Dr. Bharadh</option>
<option>Dr. Chaitanya</option>
<option>Dr. Harsh</option>
<option>Dr. Sindhu</option>
<option>Dr. Saranya</option>
<option>Dr. Nihal</option>

</select>

<input
type="date"
value={appointmentDate}
onChange={(e)=>setAppointmentDate(e.target.value)}
/>

<button onClick={addAppointment}>Book Appointment</button>

{appointments.map((a,i)=>(

<div key={i} className="card">

<p>Patient: {a.appointmentPatient}</p>
<p>Doctor: {a.appointmentDoctor}</p>
<p>Date: {a.appointmentDate}</p>

</div>

))}

</div>

);

}

export default App;