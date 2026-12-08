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
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://hexalearn.com/internal/chatbot_dev/widget_v8.js';
      script.setAttribute('data-tenant', 'tenant_hexalearn');
      script.setAttribute('data-theme', '#004593');
      script.setAttribute('data-api-url', 'https://hexalearn.com/internal/chatbot_dev/backend/index.php/api');
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }

    // Ensure all dynamically injected buttons have accessible names
    const ensureButtonA11y = () => {
      document.querySelectorAll('button.hexa-send, button[class*="hexa-"], button[id*="hexa-"]').forEach((btn) => {
        if (!btn.getAttribute('aria-label') && !btn.textContent?.trim()) {
          btn.setAttribute('aria-label', btn.classList.contains('hexa-send') ? 'Send chatbot message' : 'HexaLearn AI Assistant');
        }
      });
    };

    ensureButtonA11y();
    const observer = new MutationObserver(() => {
      ensureButtonA11y();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
    };
  }, []);

  return null;
};

