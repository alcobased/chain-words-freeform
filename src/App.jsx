import React from "react";
import "./layout.css";
import ControlPanel from "./components/ControlPanel";
import SidePanel from "./components/SidePanel";
import MainArea from "./components/MainArea";

const App = () => (
  <div className="app-layout">
    <ControlPanel />
    <SidePanel />
    <MainArea />
  </div>
);

export default App;
