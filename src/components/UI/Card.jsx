import React from 'react';
import './UI.css';

const Card = ({ title, children, headerAction, className = '' }) => {
    return (
        <div className={`card ${className}`}>
            {(title || headerAction) && (
                <div className="card-header">
                    {title && <span>{title}</span>}
                    {headerAction && <div>{headerAction}</div>}
                </div>
            )}
            <div className="card-body">
                {children}
            </div>
        </div>
    );
};

export default Card;
