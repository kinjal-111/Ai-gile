import "bootstrap-icons/font/bootstrap-icons.css"; // Import Bootstrap Icons
import React, { useState } from "react";
import "./App.css";
import DataToggle from "./components/DataToggle";
import './components/shared.css';
import WorkflowManager from "./components/WorkflowManager/WorkflowManager";
import { setUseDummyData } from "./services/aiService";

function App() {
  const [isDummy, setIsDummy] = useState(() => {
    // Try to get initial value from aiService
    try {
      return require("./services/aiService").getUseDummyData();
    } catch {
      return false;
    }
  });

  const handleToggleDummy = (val) => {
    setIsDummy(val);
    setUseDummyData(val);
  };

  return (
    <>
      <DataToggle isDummy={isDummy} setIsDummy={handleToggleDummy} />
      <WorkflowManager isDummy={isDummy} />
    </>
  );
}

export default App;
