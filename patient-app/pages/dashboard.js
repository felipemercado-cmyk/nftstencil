import { useState } from 'react';

export default function Dashboard() {
  const [strain, setStrain] = useState('');
  const [quantity, setQuantity] = useState('');
  const [format, setFormat] = useState('');
  const [effects, setEffects] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('/api/medicine', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ strain, quantity, format, effects }),
    });

    if (response.ok) {
      // Handle success
      setStrain('');
      setQuantity('');
      setFormat('');
      setEffects('');
    } else {
      // Handle error
    }
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="strain">Strain</label>
        <input
          type="text"
          id="strain"
          value={strain}
          onChange={(e) => setStrain(e.target.value)}
        />
        <label htmlFor="quantity">Quantity</label>
        <input
          type="text"
          id="quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <label htmlFor="format">Format</label>
        <input
          type="text"
          id="format"
          value={format}
          onChange={(e) => setFormat(e.target.value)}
        />
        <label htmlFor="effects">Effects</label>
        <textarea
          id="effects"
          value={effects}
          onChange={(e) => setEffects(e.target.value)}
        />
        <button type="submit">Track Medicine</button>
      </form>
    </div>
  );
}
