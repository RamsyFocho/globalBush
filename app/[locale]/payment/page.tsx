'use client';
import { useState } from 'react';

export default function PaymentForm() {
  const [momoNumber, setMomoNumber] = useState('');
  const [amount, setAmount] = useState(10);
  const [status, setStatus] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState("");

  const initiatePayment = async () => {
    setStatus('Sending payment request...');
    const res = await fetch('/api/test/mtn/initiate-payment', {
      method: 'POST',
      body: JSON.stringify({ amount, momoNumber }),
      headers: { 'Content-Type': 'application/json' },
    });

    const data = await res.json();
    if (data.success) {
      console.log("Momo request to pay log", data);
      if(data.referenceId){
        console.log(data.referenceId);
        setReferenceId(data.referenceId);
        setStatus('Payment request sent. Await callback confirmation...');
      }
      else{
        setStatus(`Error: ${data.referenceId}`);
      }
    } else {
      setStatus(`Error: ${data.error}`);
    }
  };

  const checkStatus = async () => {
    if (!referenceId) return;
    console.log("Checking stus refId ",referenceId)
    const res = await fetch(`/api/test/mtn/status/${referenceId}`);
    const data = await res.json();
    if (data.success) {
      console.log("Momo log", data);
      setStatus(`Payment Status: ${data.status}`);
    } else {
      setStatus(`Error: ${data.error}`);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">MTN Payment Test</h1>
      <input
        className="border p-2 mb-2 w-full"
        placeholder="2376XXXXXXXX"
        value={momoNumber}
        onChange={(e) => setMomoNumber(e.target.value)}
      />
      <input
        type="number"
        className="border p-2 mb-2 w-full"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      />
      <button className="bg-yellow-500 p-2 w-full" onClick={initiatePayment}>Send Payment</button>
      {referenceId && <button className="mt-2 bg-black text-white p-2 w-full" onClick={checkStatus}>Check Status</button>}
      {status && <p className="mt-4">{status}</p>}
    </div>
  );
}
