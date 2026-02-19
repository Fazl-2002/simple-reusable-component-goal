import React from 'react';
import './App.css';
import Badge from './Badge';

function App() {
  return (
    <div className="App">
      {/* اشکال شناور پس‌زمینه */}
      <div className="floating-shape shape1"></div>
      <div className="floating-shape shape2"></div>
      <div className="floating-shape shape3"></div>
      
      {/* هدر با دیزاین خاص */}
      <div className="header">
        <h1>✨ Week 1 Assignment ✨</h1>
        <h2>Simple Reusable Component</h2>
      </div>

      {/* کانتینر اصلی بج‌ها */}
      <div className="badge-container">
        <Badge 
          label="Course" 
          value="React" 
          color="1"
        />
        <Badge 
          label="Week" 
          value="1" 
          color="2"
        />
        <Badge 
          label="Topic" 
          value="Props" 
          color="3"
        />
        <Badge 
          label="Student" 
          value="Farahnaz Fazl" 
          color="4"
        />
      </div>

      {/* فوتر شیک */}
      <div className="footer">
        <p>
          <span>✨</span> 
          Made with ❤️  by Farahnaz Fazl 
          <span>⚡</span>
        </p>
      </div>
    </div>
  );
}

export default App;