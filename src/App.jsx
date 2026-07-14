import "./App.css"
import React, { useState } from 'react'
import {QRCodeCanvas} from 'qrcode.react';

const App = () => {
  const [link, setLink] = useState("")
  const [qrCode, setQrCode] = useState("")

  const handleGenerate = (e) => {
    e.preventDefault();
    setQrCode(link);
  }

  return (
    <div className="app">
      <div className="card-container">
        <h1>QR Code Generator</h1>
        <form onSubmit={handleGenerate}>
            <input 
              type="text"
              id="text"
              minLength={15}
              placeholder="Enter text for QR code"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              />
            <button 
              className="generate"
              type="submit" 
              >Generate</button>
            <button 
              className="clear" 
              type="button" 
              onClick={() => { setLink(""); setQrCode(""); }}>
              Clear
            </button>
          </form>
          <div className="qr-code">
            <QRCodeCanvas value={qrCode} size={250} />
          </div>
        </div>
      </div>
    )
  }

  export default App
