import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";

import App from "./app.jsx";

const domNode=document.getElementById('root');
const root=ReactDOM.createRoot(domNode);

root.render(
    <React.StrictMode>
    <BrowserRouter>
        <App />
    </BrowserRouter>
    </React.StrictMode>
)