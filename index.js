import { useState } from 'react';

export default function Home() {
  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('');
  const [doj, setDoj] = useState('');
  const [letter, setLetter] = useState('');

  const generateLetter = async () => {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, designation, doj })
    });
    const data = await response.json();
    setLetter(data.letter);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>HR Appointment Letter Generator</h1>
      <input placeholder="Employee Name" onChange={e => setName(e.target.value)} /><br />
      <input placeholder="Designation" onChange={e => setDesignation(e.target.value)} /><br />
      <input placeholder="Date of Joining" onChange={e => setDoj(e.target.value)} /><br />
      <button onClick={generateLetter}>Generate</button>
      <pre>{letter}</pre>
    </div>
  );
}