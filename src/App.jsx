// import { useState } from 'react'
// import InputBox from './components/InputBox'
import './App.css'

import { useState, useEffect } from "react";

function App() {
  const [currencies, setCurrencies] = useState([]);
  const [amount, setAmount] = useState(1);
  const defaultset = () => {
    if (amount === "" || amount < 0 ) {
      setAmount(1);
    }
  };
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("PKR");
  const [result, setResult] = useState("");

  useEffect(() => {
    fetch("https://open.er-api.com/v6/latest/USD")
      .then((res) => res.json())
      .then((data) => {
        const currencyList = Object.keys(data.rates);
        setCurrencies(currencyList);
      });
  }, []);

  const convertCurrency = async () => {
    const res = await fetch(
      `https://open.er-api.com/v6/latest/${fromCurrency}`
    );

    const data = await res.json();
    const rate = data.rates[toCurrency];
    
    setResult((amount * rate).toFixed(2));
  };

  return (
    <div
      className="bg-gray-300 flex flex-col items-center justify-center rounded-2xl p-4"
      style={{
        textAlign: "center",
        marginTop: "80px"
      }}>
      <h1>Currency Converter</h1>

      <input
        className='bg-white font-bold p-2 rounded-md text-center outline-none w-full'
        type="number"
        onClick={defaultset}
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br /><br />
      <div className='flex flex-col font-bold bg-white w-full items-center justify-center gap-4 p-4'>
        <div>
      <select
        // className='font-bold'
        value={fromCurrency}
        onChange={(e) => setFromCurrency(e.target.value)}
      >
        {currencies.map((cur) => (
          <option key={cur}>{cur}</option>
        ))}
      </select>

      <span> → </span>

      <select
        // className='font-bold'
        value={toCurrency}
        onChange={(e) => setToCurrency(e.target.value)}
      >
        {currencies.map((cur) => (
          <option key={cur}>{cur}</option>
        ))}
        </select>
        </div>
        <h2 >
        {amount} {fromCurrency} = {result} {toCurrency}
      </h2>
      </div>
      

      <br /><br />

      <button
        className='w-full'
        onClick={convertCurrency}>
        <div className='font-bold '>
          Convert
        </div>
        
      </button>
    </div>
  );
}

export default App;