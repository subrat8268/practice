import React, { useState } from "react";

const tabs = [
  { id: 1, label: "Tab 1", content: "Content for tab 1" },
  { id: 2, label: "Tab 2", content: "Content for tab 2" },
  { id: 3, label: "Tab 3", content: "Content for tab 3" },
];

const TabBar = () => {
  const [activeTab, setActiveTab] = useState(1);

  const toggle = (id) => {
    setActiveTab(id);
  };

  return (
    <div style={{ width: "100%" }}>
      <div style={{ display: "flex", gap: "8px" }}>
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => toggle(tab.id)}>
            {tab.label}
          </button>
        ))}
      </div>
      <div>{tabs.find((tab) => tab.id === activeTab).content}</div>
    </div>
  );
};

export default TabBar;
