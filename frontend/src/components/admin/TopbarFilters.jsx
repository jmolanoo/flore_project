import React, { useState } from "react";

export default function TopbarFilters() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 p-6">
      <div>
        <h1 className="text-xl font-semibold">Order</h1>
        <p className="text-sm text-slate-500">28 orders found</p>
      </div>

      <div className="flex items-center gap-3">
        <DateInput label="From" value={from} onChange={setFrom} />
        <DateInput label="To" value={to} onChange={setTo} />
        <Avatar />
      </div>

      {/* Tabs */}
      <div className="w-full pt-2">
        <div className="flex gap-1 rounded-2xl bg-slate-100 p-1 text-sm">
          {["All orders","Preparing","Pending","Completed","Dispatched"].map((label, i) => (
            <button
              key={i}
              className={`rounded-xl px-3 py-1.5 ${i===0 ? "bg-white shadow text-slate-900" : "text-slate-500 hover:text-slate-700"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

function DateInput({ label, value, onChange }) {
  return (
    <label className="grid text-xs text-slate-500">
      <span className="mb-1">{label}</span>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#9C7696]/60"
      />
    </label>
  );
}

function Avatar() {
  return (
    <div className="flex items-center gap-3">
      <button
        className="rounded-xl border border-slate-200 bg-white p-2 hover:bg-[#FFF5F2]"
        aria-label="Notifications"
      >
        <BellIcon className="size-4 text-slate-500" />
      </button>
      <div className="size-9 overflow-hidden rounded-xl ring-1 ring-slate-200 shadow-sm">
        <img src="https://i.pravatar.cc/80?img=5" alt="User" className="h-full w-full object-cover" />
      </div>
    </div>
  );
}

function BellIcon(props){return(<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}><path d="M6 8a6 6 0 1 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/></svg>)}
