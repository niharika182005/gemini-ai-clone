// import React from 'react'
// import { createRoot, ReactDOM } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import ContextProvider from './context/Context.jsx'

// ReactDOM.createRoot(document.getElementById('root')).render(
//   <ContextProvider>
//     <App />
//   </ContextProvider>,
// )


// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import ContextProvider from "./context/Context";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ContextProvider>
      <App />
    </ContextProvider>
  </React.StrictMode>
);
