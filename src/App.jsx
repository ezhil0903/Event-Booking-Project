import React from "react";
import { AppProvider } from "./context/AppContext";
import Home from "./Pages/Home"; 
import "./App.css";

function App() {
  return (
    <AppProvider>
      <Home />
    </AppProvider>
  );
}

export default App;
