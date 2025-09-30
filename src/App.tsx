import React from "react";
import "./App.css";
import NavBar from "./components/NavBar/NavBar";
import { useState } from "react";
import Table from "./components/Table/Table";

function App() {
  const [activeTable, setActiveTable] = useState("Terea");
  return (
    <div className="App">
      <NavBar activeItem={activeTable} setActiveItem={setActiveTable} />
      <Table category={activeTable} />
    </div>
  );
}

export default App;
