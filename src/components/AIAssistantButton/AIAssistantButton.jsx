import React from 'react';
import './AIAssistantButton.scss';

import aiIcon from '../../assets/icons/AI.svg';

const AIAssistantButton = () => {
    const handleClick = () => {
        alert('AI Assistant clicked!');
    };

    return (
        <div className='ai-assistant-wrapper' onClick={handleClick}>
            <button className="ai-assistant-button">
                AI Assistant
            </button>
            <div className="ai-icon">
                <img src={aiIcon} alt="AI Assistant" />
            </div>
        </div>
    );
};

export default AIAssistantButton;