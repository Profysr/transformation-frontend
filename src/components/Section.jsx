// src/components/Section.jsx
import React from "react";

const Section = ({ title, children, highlight = false }) => (
  <div
    className={`p-6 rounded-lg border transition-all ${
      highlight ? "bg-blue-50 border-blue-200" : "bg-white border-gray-200"
    }`}
  >
    {title && (
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
    )}
    <div className="space-y-6">{children}</div>
  </div>
);

export default Section;
