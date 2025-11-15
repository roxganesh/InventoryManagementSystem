"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { generateBotResponse } from '@/lib/chatbot';

const samples = [
  'Where is MacBook?',
  'Do you have a customer named John?',
  'What is the address of Ganesh?',
  'How many items do we have?',
  'What is the total value of inventory?'
];

export default function ChatbotTestPage() {
  const [responses, setResponses] = useState<string[]>([]);

  const runSamples = () => {
    const out = samples.map(q => `${q} → ${generateBotResponse(q)}`);
    setResponses(out);
  };

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold">Chatbot Test</h1>
      <p className="text-gray-600">Quick test harness for <code>generateBotResponse</code> (uses local store).</p>

      <div className="flex gap-2">
        <Button variant="primary" onClick={runSamples}>Run Samples</Button>
      </div>

      <div className="mt-4 space-y-2">
        {responses.length === 0 ? (
          <p className="text-sm text-gray-500">No results yet. Click Run Samples.</p>
        ) : (
          responses.map((r, i) => (
            <div key={i} className="p-3 bg-gray-50 rounded border">{r}</div>
          ))
        )}
      </div>
    </div>
  );
}
