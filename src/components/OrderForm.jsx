// src/components/OrderForm.jsx
import { useState } from "react";

export default function OrderForm({ car, onComplete }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", days: 1 });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Order placed for ${car.model} \nName: ${form.name}\nDays: ${form.days}`);
    if (onComplete) onComplete();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className="text-sm">Full name</label>
        <input required value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} className="w-full border rounded p-2"/>
      </div>
      <div>
        <label className="text-sm">Email</label>
        <input required type="email" value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} className="w-full border rounded p-2"/>
      </div>
      <div>
        <label className="text-sm">Phone</label>
        <input required value={form.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} className="w-full border rounded p-2"/>
      </div>
      <div>
        <label className="text-sm">Days</label>
        <input required type="number" min="1" value={form.days} onChange={(e)=>setForm({...form,days:e.target.value})} className="w-full border rounded p-2"/>
      </div>
      <button type="submit" className="mt-2 w-full bg-purple-600 text-white py-2 rounded-lg">Book Now</button>
    </form>
  );
}
