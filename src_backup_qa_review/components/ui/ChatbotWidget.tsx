import React, { useEffect } from 'react';

/**
 * ChatbotWidget
 * Safely loads the official HexaLearn chatbot script once on mount.
 * Prevents duplicated renders, unhandled rejections, and avoids blocking critical path render.
 */
export const ChatbotWidget: React.FC = () => {
  useEffect(() => {
    // Check if widget script is already in the document
    const existingScript = document.querySelector('script[src*="chatbot_dev/widget_v8.js"]');
    if (existingScript) return;

    const script = document.createElement('script');
    script.src = 'https://hexalearn.com/internal/chatbot_dev/widget_v8.js';
    script.setAttribute('data-tenant', 'tenant_hexalearn');
    script.setAttribute('data-theme', '#004593');
    script.setAttribute('data-api-url', 'https://hexalearn.com/internal/chatbot_dev/backend/index.php/api');
    script.async = true;
    script.defer = true;

    document.body.appendChild(script);

    return () => {
      // Optional cleanup on unmount if needed
    };
  }, []);

  return null;
};
