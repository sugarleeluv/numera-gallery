import React from 'react';

export default function GoogleRuntimeLogo({ name, className = 'h-5 w-5' }) {
  switch (name) {
    case 'Gemini Canvas':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="gemini-grad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1BA1E3" />
              <stop offset="48%" stopColor="#5489D6" />
              <stop offset="80%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            d="M12 2C12.35 7.25 16.75 11.65 22 12C16.75 12.35 12.35 16.75 12 22C11.65 16.75 7.25 12.35 2 12C7.25 11.65 11.65 7.25 12 2Z"
            fill="url(#gemini-grad)"
          />
        </svg>
      );

    case 'Firebase Hosting':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5.2 17.8L7.6 3.5C7.72 2.82 8.66 2.66 9.0 3.26L11.6 7.95L5.2 17.8Z"
            fill="#FFA000"
          />
          <path
            d="M5.2 17.8L13.5 9.65L16.35 7.1C16.82 6.68 17.57 6.96 17.66 7.58L19.1 17.8L12.5 21.52C12.19 21.7 11.81 21.7 11.5 21.52L5.2 17.8Z"
            fill="#FFCA28"
          />
          <path
            d="M5.2 17.8L11.6 7.95L13.5 9.65L5.2 17.8Z"
            fill="#F57C00"
          />
          <path
            d="M11.6 7.95L13.85 11.95L5.2 17.8L11.6 7.95Z"
            fill="#FF8F00"
            fillOpacity="0.85"
          />
        </svg>
      );

    case 'Google AI Studio':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="aistudio-grad" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="60%" stopColor="#669DF6" />
              <stop offset="100%" stopColor="#A142F4" />
            </linearGradient>
          </defs>
          <path
            d="M11 4H6.5C5.12 4 4 5.12 4 6.5V17.5C4 18.88 5.12 20 6.5 20H17.5C18.88 20 20 18.88 20 17.5V13"
            stroke="#8AB4F8"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M16.5 2.5C16.72 5.75 19.25 8.28 22.5 8.5C19.25 8.72 16.72 11.25 16.5 14.5C16.28 11.25 13.75 8.72 10.5 8.5C13.75 8.28 16.28 5.75 16.5 2.5Z"
            fill="url(#aistudio-grad)"
          />
          <circle cx="9.25" cy="14.75" r="1.5" fill="#4285F4" />
        </svg>
      );

    case 'Cloud Run':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M9.5 3.5L21 12H13L9.5 3.5Z" fill="#669DF6" />
          <path d="M9.5 20.5L21 12H13L9.5 20.5Z" fill="#4285F4" />
          <path d="M3.5 6.5L7.5 12L5.2 12L2 6.5H3.5Z" fill="#AECBFA" />
          <path d="M3.5 17.5L7.5 12L5.2 12L2 17.5H3.5Z" fill="#4285F4" />
          <path d="M6.8 5L11.2 12H8.5L5.2 5H6.8Z" fill="#8AB4F8" />
          <path d="M6.8 19L11.2 12H8.5L5.2 19H6.8Z" fill="#1A73E8" />
        </svg>
      );

    case 'Apps Script':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12.2 4C7.78 4 4.2 7.58 4.2 12C4.2 16.42 7.78 20 12.2 20C15.95 20 19.1 17.42 19.96 13.94"
            stroke="#4285F4"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M12.2 4C16.2 4 19.5 6.95 20.08 10.8H11.8"
            stroke="#669DF6"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.6 7.8L18.2 10.8L14.6 13.8"
            stroke="#1A73E8"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="5" fill="#4285F4" />
        </svg>
      );
  }
}
