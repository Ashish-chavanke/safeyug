import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ParticlesBg from "./ParticlesBg";

const PasswordEncryptor = () => {
  const [plain, setPlain] = useState("");
  const [key, setKey] = useState(50);
  const [encrypted, setEncrypted] = useState("");
  const navigate = useNavigate();

  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symbols = "@!#$%^&*()_+";

  const makeStrongPassword = (text, key) => {
    if (!text) text = "user1234";
    if (text.length < 8) text = text.padEnd(8, "x");

    let result = "";
    for (let i = 0; i < text.length; i++) {
      let charCode = text.charCodeAt(i) + key + i;
      result += String.fromCharCode((charCode % 94) + 33);
    }

    const passwordChars = [];
    for (let i = 0; i < result.length; i++) {
      const c = result.charCodeAt(i);
      if (i % 4 === 0) passwordChars.push(upper[c % upper.length]);
      else if (i % 4 === 1) passwordChars.push(lower[c % lower.length]);
      else if (i % 4 === 2) passwordChars.push(numbers[c % numbers.length]);
      else passwordChars.push(symbols[c % symbols.length]);
    }

    if (!passwordChars.some(c => upper.includes(c))) passwordChars[0] = upper[result.charCodeAt(0) % upper.length];
    if (!passwordChars.some(c => lower.includes(c))) passwordChars[1] = lower[result.charCodeAt(1) % lower.length];
    if (!passwordChars.some(c => numbers.includes(c))) passwordChars[2] = numbers[result.charCodeAt(2) % numbers.length];
    if (!passwordChars.some(c => symbols.includes(c))) passwordChars[3] = symbols[result.charCodeAt(3) % symbols.length];

    return passwordChars.join("");
  };

  const handleGenerate = () => {
    if (plain.length < 1) return alert("Enter plain text password!");
    const strongPass = makeStrongPassword(plain, key);
    setEncrypted(strongPass);
  };

  const handleCopy = () => {
    if (!encrypted) return;
    navigator.clipboard.writeText(encrypted);
    alert("Encrypted password copied!");
  };

  return (
    <>
      <ParticlesBg />

      <div className="flex flex-col items-center min-h-screen px-4 pt-20 text-white bg-transparent">
       

        {/* 🔥 GLOW CARD */}
        <div className="bg-[#111111] border border-green-500 rounded-xl p-10 w-full max-w-md shadow-[0_0_25px_#22c55e] transition">

          <h1 className="mb-2 text-2xl font-bold text-center text-green-400">
            SafeYug 🔐
          </h1>

          {/* 🔥 TAGLINE */}
          <p className="text-sm text-gray-400 text-center mb-6">
            Generate secure encrypted passwords instantly
          </p>

          <input
            type="text"
            value={plain}
            onChange={(e) => setPlain(e.target.value)}
            placeholder="Enter your base password..."
            className="w-full mb-4 p-3 bg-[#1a1a1a] border border-green-500 rounded text-white 
            placeholder-gray-400 
            focus:outline-none focus:ring-2 focus:ring-green-400 
            hover:border-green-400 
            shadow-inner 
            transition"
            />

          <label className="block mb-2 text-green-400">
            Select Key ({key})
          </label>

          <input
            type="range"
            min="0"
            max="100"
            value={key}
            onChange={(e) => setKey(Number(e.target.value))}
            className="w-full mb-6 accent-green-500"
          />

          {/* 🔥 GLOW BUTTON */}
          <button
            onClick={handleGenerate}
            className="w-full py-2 text-black bg-green-600 rounded hover:bg-green-500 hover:shadow-[0_0_15px_#22c55e] transition"
          >
            Generate Encrypted Password
          </button>

          {encrypted && (
            <div className="p-4 mt-6 border border-green-500 rounded bg-[#0d0d0d] shadow-[0_0_10px_#22c55e]">
              <p className="mb-2 text-green-300">Encrypted Password:</p>
              <p className="break-all">{encrypted}</p>

              <button
                onClick={handleCopy}
                className="w-full py-2 mt-3 text-black bg-green-500 rounded hover:bg-green-400 hover:shadow-[0_0_10px_#22c55e] transition"
              >
                Copy
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default PasswordEncryptor;