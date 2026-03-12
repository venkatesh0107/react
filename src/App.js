import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(false);
  const [format24, setFormat24] = useState(false);

  const hour = time.getHours();

let greeting = "";

if (hour < 12) greeting = "Good Morning";
else if (hour < 18) greeting = "Good Afternoon";
else greeting = "Good Evening";

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

 return (
  <div
    style={{
      textAlign: "center",
      marginTop: "100px",
      backgroundColor: darkMode ? "black" : "white",
      color: darkMode ? "white" : "black",
      height: "100vh"
    }}
  >
    <h1>Digital Clock</h1>

    <h2>
 {time.toLocaleTimeString([], {
   hour12: !format24
 })}
   </h2> 
   <h3>{greeting}</h3>

<button onClick={() => setFormat24(!format24)}>
 Toggle 12/24 Hour
</button>

    <h3>{time.toDateString()}</h3>

    <button onClick={() => setDarkMode(!darkMode)}>
      Toggle Theme
    </button>

  </div>
);
}

export default App;