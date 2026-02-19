import React from 'react';

function Badge({ label, value, color = "1" }) {
  return (
    <div className="badge" data-color={color} style={{"--order": color}}>
      {/* دایره‌های دکوراتیو بادکنکی */}
      <div className="deco-circle"></div>
      <div className="deco-circle"></div>
      <div className="deco-circle"></div>
      <div className="deco-circle"></div>
      
      {/* محتوای اصلی بج */}
      <span className="label">{label}</span>
      <span className="value">{value}</span>
    </div>
  );
}

export default Badge;