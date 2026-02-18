import React, { useState } from 'react';
import '../styles/Calculator.css';

const Calculator = () => {
  const [goldRatePerTola, setGoldRatePerTola] = useState(''); // Per Tola Rate
  const [weight, setWeight] = useState('');
  const [karat, setKarat] = useState(24);
  const [result, setResult] = useState(null);

  // International standard: 1 Tola = 11.664 Grams
  const GRAMS_IN_TOLA = 11.664;

  const purityMap = {
    24: 1.0,
    22: 0.916,
    21: 0.875,
    18: 0.75
  };

  const calculateZakat = (e) => {
    e.preventDefault();
    if (!goldRatePerTola || !weight) return alert("Meharbani farmakar saari maloomat darj karein");

    // 1. Pehle Tola rate ko Gram rate mein convert karenge
    const ratePerGram = parseFloat(goldRatePerTola) / GRAMS_IN_TOLA;

    // 2. Gold ki purity (Karat) ke hisab se pure gold nikalenge
    const purityFactor = purityMap[karat];
    const pureEquivalent = parseFloat(weight) * purityFactor;

    // 3. Total value aur Zakat calculate karenge
    const totalValue = pureEquivalent * ratePerGram;
    const zakatAmount = totalValue * 0.025; // 2.5% Zakat

    setResult({
      pureWeight: pureEquivalent.toFixed(3),
      totalValue: Math.round(totalValue).toLocaleString(),
      zakat: Math.round(zakatAmount).toLocaleString(),
      gramRate: ratePerGram.toFixed(2)
    });
  };

  const reset = () => {
    setGoldRatePerTola('');
    setWeight('');
    setKarat(24);
    setResult(null);
  };

  return (
    <section className="calculator-container">
      <div className="calc-card">
        <h2 className="section-title">Zakat Calculator</h2>
        <form onSubmit={calculateZakat}>
          
          <div className="input-group">
            <label>Sone ki Price (Per Tola - 24K)</label>
            <input 
              type="number" 
              value={goldRatePerTola} 
              onChange={(e) => setGoldRatePerTola(e.target.value)} 
              placeholder="e.g. 215000" 
            />
            <small style={{color: '#d4af37', fontSize: '0.7rem'}}>* Calculator ise khud Grams mein convert kar lega</small>
          </div>

          <div className="input-row">
            <div className="input-group">
              <label>Sone ki Purity (Karat)</label>
              <select value={karat} onChange={(e) => setKarat(e.target.value)}>
                <option value={24}>24K (Pure Gold)</option>
                <option value={22}>22K (Jewellery)</option>
                <option value={21}>21K (Jewellery)</option>
                <option value={18}>18K (Jewellery)</option>
              </select>
            </div>
            <div className="input-group">
              <label>Sone ka Wazan (Grams)</label>
              <input 
                type="number" 
                value={weight} 
                onChange={(e) => setWeight(e.target.value)} 
                placeholder="Grams mein wazan likhein" 
              />
            </div>
          </div>

          <div className="button-group">
            <button type="submit" className="calc-btn">Zakat Calculate Karein</button>
            <button type="button" onClick={reset} className="reset-btn" style={{marginTop: '10px', background: 'transparent', color: '#fff', border: '1px solid #444', padding: '10px', width: '100%', borderRadius: '8px'}}>Reset</button>
          </div>
        </form>

        {result && (
          <div className="result-card">
            <div className="result-item" style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
              <span>Khalis Sona (Pure Gold):</span>
              <strong>{result.pureWeight} g</strong>
            </div>
            <div className="result-item" style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
              <span>Market Value (Approx):</span>
              <strong>Rs. {result.totalValue}</strong>
            </div>
            <hr style={{borderColor: 'rgba(212, 175, 55, 0.3)', margin: '15px 0'}} />
            <div className="zakat-total" style={{textAlign: 'center'}}>
              <span style={{color: '#fff', fontSize: '0.9rem'}}>Wajib-ul-Ada Zakat (2.5%)</span>
              <h3 style={{color: '#d4af37', fontSize: '2.2rem', marginTop: '5px'}}>Rs. {result.zakat}</h3>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Calculator;