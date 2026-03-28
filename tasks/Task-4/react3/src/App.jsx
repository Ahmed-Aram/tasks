import React, { useState } from 'react';
function ThemeToggle() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  return (
    <div className='vh-100 ' style={{background: isDarkMode ? '#333' : '#FFF', color:isDarkMode ? '#FFF' : '#333'}}>
      <button className='btn btn-secondary m-3' onClick={() => setIsDarkMode(!isDarkMode)}>
        Switch to {isDarkMode ? "Light" : "Dark"} Mode
      </button>

      <h1 className='my-5 '>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cupiditate officiis quam id, officia quae impedit dicta eligendi alias in sint accusamus suscipit eos, nemo harum quasi. Autem debitis dicta quae.</h1>
    </div>
  );
}
export default ThemeToggle;