'use client';

import { useState, useEffect } from 'react';

export default function Form() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  useEffect(() => {
    console.log('Form Mounted ✅');
    return () => console.log('Form Unmounted ❌');
  }, []);

  return (
    <div className="flex flex-col gap-3">
      <input
        type="text"
        placeholder="Your Name"
        className="border p-2 rounded"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Your Age"
        className="border p-2 rounded"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <p className="text-sm text-gray-600">
        Current State → <strong>{name || '(no name)'}</strong> -{' '}
        <strong>{age || '(no age)'}</strong>
      </p>
    </div>
  );
}
