
import React from 'react';

const Logo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#818cf8', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#c084fc', stopOpacity: 1 }} />
            </linearGradient>
        </defs>
        <path
            fill="url(#logoGradient)"
            d="M50,5 L95,27.5 L95,72.5 L50,95 L5,72.5 L5,27.5 Z M50,15 L15,32.5 v35 L50,85 l35,-17.5 v-35 Z"
        />
        <path
            fill="url(#logoGradient)"
            d="M50,25 L77.5,41.25 v17.5 L50,75 L22.5,58.75 v-17.5 Z"
            opacity="0.6"
        />
    </svg>
);

export default Logo;
