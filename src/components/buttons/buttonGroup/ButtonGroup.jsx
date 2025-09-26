import React, { useState, useEffect } from 'react';

const CustomButtonGroup = ({ buttons, defaultSelectedIndex = 1, onButtonSelect }) => {
  const [selectedIndex, setSelectedIndex] = useState(defaultSelectedIndex);
  const [indicatorStyle, setIndicatorStyle] = useState({});

  // Calculate and update the indicator position and width
  useEffect(() => {
    if (buttons.length > 0) {
      const buttonElements = document.querySelectorAll('.button-group-button');
      if (buttonElements[selectedIndex]) {
        const selectedButton = buttonElements[selectedIndex];
        const { offsetLeft, offsetWidth } = selectedButton;
        
        setIndicatorStyle({
          left: `${offsetLeft+4}px`,
          width: `${offsetWidth}px`,
          transition: 'all 0.3s ease',
        });
      }
    }
  }, [selectedIndex, buttons]);

  const handleButtonClick = (index) => {
    setSelectedIndex(index);
    if (onButtonSelect) {
      onButtonSelect(index);
    }
  };

  return (
    <div className="relative bg-gray-200 rounded-full p-[4px] inline-flex">
      {/* Background indicator */}
      <div 
       className="absolute h-8 rounded-full  bg-gradient-to-r from-[#4793FF] to-[#FF7F23] "
        style={indicatorStyle}
      />
      
      {/* Buttons */}
      <div className="relative flex">
        {buttons.map((buttonText, index) => (
          <button
            key={index}
            className={`w-24 cursor-pointer button-group-button px-[12px] text-sm h-8 flex justify-center items-center rounded-md relative z-10 transition-colors duration-300 ${index===selectedIndex?"text-white":"text-black"}`}
            onClick={() => handleButtonClick(index)}
          >
            {buttonText}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CustomButtonGroup;