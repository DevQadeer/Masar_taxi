import type { VehicleId } from '../i18n/translations';

interface VehicleIconProps {
  type: VehicleId;
  className?: string;
}

export function VehicleIcon({ type, className = 'w-10 h-7' }: VehicleIconProps) {
  switch (type) {
    case 'sedan':
      return (
        <svg viewBox="0 0 48 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M5 18.5h38M6.5 18.5l2.2-5c.6-1.4 1.8-2.4 3.3-2.7l6.5-1h7.2c1.6 0 3.1.8 4 2.1l3.1 4.1 4.4 1c1.3.3 2.3 1.4 2.3 2.8v.7H6.5v-2z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.5 11.2l1.8 3.6h13.5l-2.1-3.3c-.4-.6-1-.9-1.7-.9h-9.8c-.7 0-1.3.2-1.7.6z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <circle cx="13" cy="20.5" r="3" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="35" cy="20.5" r="3" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.65" />
        </svg>
      );
    case 'suv':
      return (
        <svg viewBox="0 0 48 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M5.5 19V10.5c0-1.7 1.3-3 3-3h18.2c1.4 0 2.7.7 3.5 1.9l3.3 4.6 5.2.9c1.3.2 2.3 1.3 2.3 2.6V19H5.5z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 10.5h18.5l2.2 3.5H10v-3.5z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path d="M18 10.5V14M24.5 10.5V14" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="13.5" cy="20.5" r="3.2" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="34.5" cy="20.5" r="3.2" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.65" />
        </svg>
      );
    case 'van':
      return (
        <svg viewBox="0 0 48 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M5.5 19V8.5c0-1.7 1.3-3 3-3h23.2c1.6 0 3 .9 3.7 2.3l2.8 5.6 1.9 1c.9.5 1.4 1.4 1.4 2.4V19H5.5z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 8.5h20.5l2.4 4.8H9.5V8.5z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path d="M16.5 8.5v4.8M23.5 8.5v4.8" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="13.5" cy="20.5" r="3" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="34.5" cy="20.5" r="3" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.65" />
        </svg>
      );
    case 'executive':
      return (
        <svg viewBox="0 0 48 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 19l2-4.8c.7-1.6 2.1-2.7 3.8-3l7.8-1.1h8.2c1.7 0 3.3.9 4.2 2.3l2.7 3.9 4.8 1.1c1.3.3 2.2 1.4 2.2 2.7v.4H4.5v-1.5z"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 11.4l1.5 3.4h15.2l-2-3.1c-.4-.6-1.1-.9-1.8-.9H15.5c-.6 0-1.2.2-1.5.6z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path d="M22.5 10.8v4" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="13" cy="20.5" r="3" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.65" />
          <circle cx="35.5" cy="20.5" r="3" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.65" />
        </svg>
      );
  }
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.12c-.24.68-1.41 1.3-1.95 1.38-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37.2 0 .39.01.56.01.18 0 .42-.07.66.51.24.59.83 2.02.9 2.17.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1 2.08 1.31 2.38 1.46.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.41-.25.68-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.13.07.75-.17 1.43z" />
    </svg>
  );
}
