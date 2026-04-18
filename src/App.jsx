import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PasswordEncryptor from "./PasswordEncryptor";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PasswordEncryptor />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;