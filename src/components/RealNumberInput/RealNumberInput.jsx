import React from 'react';
import RealNumberInputStyle from './RealNumberInput.module.css';
function RealNumberInput({ value, onChange, step = "any", placeholder = "e.g., 23.5" }) {
  // No internal state for 'value'. It's fully controlled by the parent via props.

  const handleChange = (e) => {
    // The parent's onChange handler is responsible for updating the 'value' prop.
    onChange(e.target.value);
  };

  return (
    <input
    className={RealNumberInputStyle.inputStyle}
      type="number"
      value={value} // Use the prop directly
      onChange={handleChange}
      step={step}
      placeholder={placeholder}
    />
  );
}

export default RealNumberInput;