import React from 'react';

export const TechIcon = ({ name, className = "w-5 h-5" }) => {
  const iconKey = name.toLowerCase().trim();

  // 1. Laravel
  if (iconKey.includes('laravel')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path
          d="M8.2 3.8L3 6.8v10.4l9 5.2 9-5.2V6.8l-5.2-3-3.8 2.2 5.2 3v6.4l-5.2 3-5.2-3V8.8l3.8-2.2-2.6-1.5v-1.3z"
          fill="#FF2D20"
        />
        <path
          d="M12 1.5l9 5.2v10.5l-9 5.2-9-5.2V6.7l9-5.2z"
          stroke="#FF2D20"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M12 6.8l5.2 3v6.4l-5.2 3-5.2-3V9.8l5.2-3z" fill="#FF2D20" fillOpacity="0.2" />
      </svg>
    );
  }

  // 2. React
  if (iconKey.includes('react')) {
    return (
      <svg className={className} viewBox="-11.5 -10.23174 23 20.46348" fill="none">
        <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
        <g stroke="#61DAFB" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    );
  }

  // 3. PHP / PHP Native
  if (iconKey.includes('php') && !iconKey.includes('myadmin')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3C6.5 3 2 7 2 12s4.5 9 10 9 10-4 10-9-4.5-9-10-9z"
          fill="#777BB4"
        />
        <path
          d="M6.2 15h1.8l.5-2.2h1.2c1.4 0 2.3-.7 2.6-1.9.2-1-.3-1.7-1.5-1.7H7.7L6.2 15zm2.7-3.4l.4-1.6h.9c.7 0 1 .3.9.8-.1.5-.5.8-1.1.8h-.2zm4.3 3.4h1.8l.5-2.2h1.2c1.4 0 2.3-.7 2.6-1.9.2-1-.3-1.7-1.5-1.7h-3.1L13.2 15zm2.7-3.4l.4-1.6h.9c.7 0 1 .3.9.8-.1.5-.5.8-1.1.8h-.2z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // 4. CodeIgniter
  if (iconKey.includes('codeigniter')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2C8 6 6 10 6 13.5 6 17.1 8.7 20 12 20s6-2.9 6-6.5c0-2-1-4.2-2.5-6.5L12 2z"
          fill="#EE4623"
        />
        <path
          d="M12 7c-2 2.5-3 5-3 7 0 1.7 1.3 3 3 3s3-1.3 3-3c0-1.2-.6-2.6-1.5-4L12 7z"
          fill="#FDE047"
        />
        <path
          d="M12 12c-1 1.2-1.5 2.4-1.5 3.3 0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5c0-.6-.3-1.3-.7-2.1L12 12z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // 5. JavaScript
  if (iconKey.includes('javascript') || iconKey === 'js') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="4" fill="#F7DF1E" />
        <path
          d="M7 17.5c.8.5 1.7.8 2.6.8 1.4 0 2.2-.7 2.2-1.8v-6.3h-1.8v6.2c0 .6-.3.9-.9.9-.4 0-.8-.1-1.2-.3l-.9.5zm6.5-.2c1 .6 2.2 1 3.4 1 2.2 0 3.6-1.1 3.6-2.9 0-1.6-1-2.4-2.8-3.1l-.7-.3c-1.1-.4-1.6-.8-1.6-1.4 0-.7.6-1.2 1.6-1.2.9 0 1.7.3 2.3.7l.8-1.3c-.8-.5-1.8-.8-3.1-.8-2.1 0-3.4 1.2-3.4 2.8 0 1.5 1 2.4 2.7 3l.7.3c1.2.5 1.7.9 1.7 1.6 0 .8-.7 1.4-1.8 1.4-1.1 0-2.1-.4-2.8-1l-.7 1.2z"
          fill="#000000"
        />
      </svg>
    );
  }

  // 6. Next.js
  if (iconKey.includes('next')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="11" fill="#000000" />
        <path
          d="M17.5 18l-7.2-9.4h-1.8v7.8h1.5v-6.1l6.7 8.7c.3-.3.5-.7.8-1zM14.8 8.6h1.5v4.5h-1.5V8.6z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // 7. Tailwind CSS
  if (iconKey.includes('tailwind')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path
          d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.335 6.182 14.974 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.335 13.382 8.974 12 6.001 12z"
          fill="#06B6D4"
        />
      </svg>
    );
  }

  // 8. Bootstrap
  if (iconKey.includes('bootstrap')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="5" fill="#7952B3" />
        <path
          d="M8.5 6h4.3c1.7 0 2.8.9 2.8 2.2 0 .9-.5 1.6-1.4 1.9 1.1.3 1.8 1.1 1.8 2.2 0 1.5-1.3 2.5-3.2 2.5H8.5V6zm2.3 3.6h1.8c.6 0 1.1-.3 1.1-.8s-.5-.8-1.1-.8h-1.8v1.6zm0 3.2h2c.8 0 1.3-.4 1.3-.9 0-.6-.5-1-1.3-1h-2v1.9z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // 9. Node.js
  if (iconKey.includes('node')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2l9 5.2v10.4L12 22.8 3 17.6V7.2L12 2z"
          fill="#339933"
        />
        <path
          d="M12 5.5L6.5 8.7v6.5L12 18.4l5.5-3.2V8.7L12 5.5z"
          fill="#FFFFFF"
          fillOpacity="0.2"
        />
        <path
          d="M12 8.5v7m-3.5-5l3.5 2 3.5-2"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // 10. REST API
  if (iconKey.includes('rest') || iconKey.includes('api')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="6" cy="12" r="3" fill="#6366F1" />
        <circle cx="18" cy="6" r="3" fill="#06B6D4" />
        <circle cx="18" cy="18" r="3" fill="#10B981" />
        <path d="M8.5 10.5L15.5 7.5M8.5 13.5L15.5 16.5" stroke="#818CF8" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // 11. MVC Architecture
  if (iconKey.includes('mvc')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="4" rx="1.5" fill="#8B5CF6" />
        <rect x="3" y="10" width="18" height="4" rx="1.5" fill="#3B82F6" />
        <rect x="3" y="16" width="18" height="4" rx="1.5" fill="#10B981" />
      </svg>
    );
  }

  // 12. HTML5 & CSS3
  if (iconKey.includes('html') || iconKey.includes('css')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#E44D26" />
        <path d="M12 4.5v15.3l5.2-1.6 1.3-13.7H12z" fill="#F16529" />
        <path d="M7 7.5h10l-.3 3.5H9.8l.2 2.5h6.6l-.5 5.5L12 20.1l-4.1-1.1-.3-3.5h1.9l.2 1.8 2.3.6 2.3-.6.2-2.3H7.5L7 7.5z" fill="#FFFFFF" />
      </svg>
    );
  }

  // 13. PWA (Progressive Web App)
  if (iconKey.includes('pwa') || iconKey.includes('progressive')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#5A0FC8" />
        <path d="M5.5 15.5l3-7.5h2l3 7.5h-1.8l-.6-1.7H8.9l-.6 1.7H5.5zm3.8-3.2h1.4l-.7-2-.7 2zm6.2 3.2V8h1.8v7.5h-1.8zm3.5 0V8h1.8v7.5H19z" fill="#FFFFFF" />
      </svg>
    );
  }

  // 14. MySQL
  if (iconKey.includes('mysql')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 3C7 3 3 6.5 3 11c0 3.2 2 6 5.1 7.3-.2.8-.7 1.8-1.6 2.5 1.5 0 3.2-.8 4.3-2.1.7.2 1.4.3 2.2.3 5 0 9-3.5 9-8s-4-8-9-8z"
          fill="#00758F"
        />
        <path
          d="M13 8c-2.5 0-4.5 1.5-4.5 3.5S10.5 15 13 15s4.5-1.5 4.5-3.5S15.5 8 13 8zm0 5.5c-1.5 0-2.5-.9-2.5-2s1-2 2.5-2 2.5.9 2.5 2-1 2-2.5 2z"
          fill="#F29111"
        />
      </svg>
    );
  }

  // 15. PostgreSQL
  if (iconKey.includes('postgres')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#336791" />
        <path
          d="M12 5c-3 0-5.5 2-6 5 .5 1 1.5 2 3 2.5.5-1 1.5-1.8 3-1.8 1.8 0 3 1 3.5 2.5 1.5-.5 2.5-1.5 3-2.7-.5-3.2-3.2-5.5-6.5-5.5zm-3.5 9c-.5 1-1.5 2.5-2.5 3.5 2 .8 4.5.8 6.5 0-.5-.8-1-1.8-1-3-1 0-2-.3-3-.5zm7 0c-1 .2-2 .5-3 .5 0 1.2-.5 2.2-1 3 2 .8 4.5.8 6.5 0-1-1-2-2.5-2.5-3.5z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // 16. phpMyAdmin
  if (iconKey.includes('phpmyadmin') || iconKey.includes('myadmin')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="4" fill="#F38918" />
        <path
          d="M5 8c0-1.7 3.1-3 7-3s7 1.3 7 3v8c0 1.7-3.1 3-7 3s-7-1.3-7-3V8z"
          fill="#FFFFFF"
          fillOpacity="0.25"
        />
        <ellipse cx="12" cy="8" rx="6" ry="2" fill="#FFFFFF" />
        <path d="M6 11.5c1.3 1.2 3.6 2 6 2s4.7-.8 6-2M6 15c1.3 1.2 3.6 2 6 2s4.7-.8 6-2" stroke="#FFFFFF" strokeWidth="1.5" />
      </svg>
    );
  }

  // 17. Figma
  if (iconKey.includes('figma')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M8 2h4v5H8a2.5 2.5 0 010-5z" fill="#F24E1E" />
        <path d="M12 2h4a2.5 2.5 0 010 5h-4V2z" fill="#FF7262" />
        <path d="M8 7h4v5H8a2.5 2.5 0 010-5z" fill="#A259FF" />
        <path d="M12 7h4a2.5 2.5 0 010 5h-4V7z" fill="#1ABCFE" />
        <path d="M8 12h4v5H8a2.5 2.5 0 010-5z" fill="#0ACF83" />
        <path d="M12 17a2.5 2.5 0 11-5 0v-5h5v5z" fill="#0ACF83" />
      </svg>
    );
  }

  // 18. Wireframing & Layout
  if (iconKey.includes('wirefram')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#EC4899" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="2" strokeDasharray="3 3" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="9" x2="9" y2="21" />
        <line x1="13" y1="13" x2="17" y2="13" />
        <line x1="13" y1="17" x2="17" y2="17" />
      </svg>
    );
  }

  // 19. Prototyping
  if (iconKey.includes('prototyp')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="6" cy="18" r="3" fill="#F43F5E" />
        <circle cx="18" cy="6" r="3" fill="#8B5CF6" />
        <circle cx="18" cy="18" r="3" fill="#06B6D4" />
        <path d="M8.5 16.5L15.5 7.5M8.5 18h6.5" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // 20. Responsive Web Design
  if (iconKey.includes('responsive')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="1.8">
        <rect x="2" y="4" width="14" height="11" rx="1.5" />
        <rect x="14" y="9" width="8" height="12" rx="1.5" fill="#06B6D4" fillOpacity="0.1" />
        <line x1="5" y1="18" x2="13" y2="18" />
        <circle cx="18" cy="18" r="0.8" fill="#06B6D4" />
      </svg>
    );
  }

  // 21. Visual Studio Code
  if (iconKey.includes('visual studio') || iconKey.includes('vscode')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path
          d="M17.5 2.5L7.2 10.3 3.5 7.5 2 8.5l3.2 3.5L2 15.5l1.5 1 3.7-2.8 10.3 7.8 4.5-2.2V4.7l-4.5-2.2zm0 4.3v10.4l-7-5.2 7-5.2z"
          fill="#007ACC"
        />
      </svg>
    );
  }

  // 22. Git & GitHub Dual
  if (iconKey.includes('git') && iconKey.includes('github')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path
          d="M13 3.5l-5.5 5.5c-.5.5-1.3.5-1.8 0L2.8 6.1c-.5-.5-.5-1.3 0-1.8l5.5-5.5c.5-.5 1.3-.5 1.8 0l3 3c.4.4.4 1.1-.1 1.7z"
          fill="#F05032"
          transform="translate(1, 4) scale(0.85)"
        />
        <circle cx="15.5" cy="14.5" r="7" fill="#181717" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M15.5 8.5c-3.3 0-6 2.7-6 6 0 2.6 1.7 4.9 4.1 5.7.3.1.4-.1.4-.3v-1c-1.7.4-2-.8-2-.8-.3-.7-.7-.9-.7-.9-.5-.4 0-.4 0-.4.6 0 .9.6.9.6.5 1 1.4.7 1.7.5 0-.4.2-.7.4-.8-1.3-.1-2.7-.7-2.7-3 0-.7.2-1.2.6-1.6 0-.2-.3-.8.1-1.6 0 0 .5-.2 1.7.6.5-.1 1.1-.2 1.6-.2s1.1.1 1.6.2c1.2-.8 1.7-.6 1.7-.6.4.8.1 1.4.1 1.6.4.4.6 1 .6 1.6 0 2.3-1.4 2.8-2.7 3 .2.2.4.6.4 1.1v1.7c0 .2.1.4.4.3 2.4-.8 4.1-3 4.1-5.7 0-3.3-2.7-6-6-6z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // 23. Git
  if (iconKey === 'git' || (iconKey.includes('git') && !iconKey.includes('github'))) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path
          d="M21.6 10.6l-8.2-8.2c-.8-.8-2-.8-2.8 0L8.8 4.2l3.4 3.4c.8-.3 1.8-.1 2.4.6.7.7.8 1.8.4 2.6l3.3 3.3c.9-.4 2-.2 2.7.5.9.9.9 2.4 0 3.3-.9.9-2.4.9-3.3 0-.7-.7-.9-1.8-.5-2.7L14 11.9v5.4c.2.2.4.5.4.9 0 1.3-1.1 2.4-2.4 2.4s-2.4-1.1-2.4-2.4c0-.9.5-1.7 1.2-2.1v-5.6c-.7-.4-1.2-1.2-1.2-2.1 0-.6.2-1.1.5-1.5L6.6 3.5 2.4 7.7c-.8.8-.8 2 0 2.8l8.2 8.2c.8.8 2 .8 2.8 0l8.2-8.2c.8-.8.8-2.1 0-2.9z"
          fill="#F05032"
        />
      </svg>
    );
  }

  // 24. GitHub
  if (iconKey.includes('github')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="11" fill="#181717" />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 3.5c-4.7 0-8.5 3.8-8.5 8.5 0 3.8 2.4 6.9 5.8 8.1.4.1.6-.2.6-.4v-1.5c-2.4.5-2.9-1.1-2.9-1.1-.4-1-.9-1.3-.9-1.3-.8-.5.1-.5.1-.5.9.1 1.3.9 1.3.9.8 1.3 2 .9 2.5.7.1-.6.3-1 .6-1.2-1.9-.2-3.9-1-3.9-4.2 0-.9.3-1.7.9-2.3-.1-.2-.4-1.1.1-2.3 0 0 .7-.2 2.3.9.7-.2 1.4-.3 2.1-.3.7 0 1.4.1 2.1.3 1.6-1.1 2.3-.9 2.3-.9.5 1.2.2 2.1.1 2.3.6.6.9 1.4.9 2.3 0 3.3-2 4-3.9 4.2.3.3.6.8.6 1.6V19.6c0 .2.2.5.6.4 3.4-1.1 5.8-4.3 5.8-8.1 0-4.7-3.8-8.4-8.5-8.4z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // 24. Postman
  if (iconKey.includes('postman')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#FF6C37" />
        <path
          d="M14.5 7.5c-1 0-2 .6-2.5 1.5-.5-.9-1.5-1.5-2.5-1.5-1.7 0-3 1.3-3 3 0 2.5 5.5 6.5 5.5 6.5s5.5-4 5.5-6.5c0-1.7-1.3-3-3-3z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // 25. XAMPP / Laragon
  if (iconKey.includes('xampp') || iconKey.includes('laragon')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="5" fill="#FB7A24" />
        <path
          d="M6 6l12 12M18 6L6 18"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // 26. Canva
  if (iconKey.includes('canva')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="url(#canvaGrad)" />
        <defs>
          <linearGradient id="canvaGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00C4CC" />
            <stop offset="1" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <path
          d="M14.5 14c-1.5 1.2-3.5 1.2-4.5.3-.8-.8-.8-2.2.3-3.8 1.4-2 3.2-3.5 5.2-4.2-.6 2.2-1.3 4.8-1 7.7z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // 27. Microsoft Office & Excel
  if (iconKey.includes('office') || iconKey.includes('excel')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="3" width="20" height="18" rx="3" fill="#107C41" />
        <path d="M7 7.5h10v9H7z" fill="#FFFFFF" fillOpacity="0.15" />
        <path d="M8.5 8l3 4-3 4h2l2-2.7 2 2.7h2l-3-4 3-4h-2l-2 2.7-2-2.7h-2z" fill="#FFFFFF" />
      </svg>
    );
  }

  // 28. Hardware & Networking
  if (iconKey.includes('hardware') || iconKey.includes('network') || iconKey.includes('printer')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="1.8">
        <rect x="4" y="3" width="16" height="12" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="15" x2="12" y2="21" />
        <circle cx="8" cy="9" r="1" fill="#10B981" />
        <circle cx="12" cy="9" r="1" fill="#10B981" />
        <circle cx="16" cy="9" r="1" fill="#10B981" />
      </svg>
    );
  }

  // Default fallback code icon
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
};
