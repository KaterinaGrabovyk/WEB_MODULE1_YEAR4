import React from "react";

export default function Tabs({tabs, current, onChange}) {
  return (
    <div>
      <div style={{display:"flex", gap:"8px", marginBottom:20}}>
        {tabs.map((tab, idx) => (
          <button
            key={tab.label}
            type="button"
            onClick={() => onChange(idx)}
            style={{
              background: idx === current ? "#3e6b89" : "#3dd2cc",
              color: idx === current ? "#fff" : "#000"
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div>{tabs[current].content}</div>
    </div>
  );
}
