'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    voiceflow: {
      chat: {
        load: (config: {
          verify: { projectID: string };
          url: string;
          versionID: string;
        }) => void;
      };
    };
  }
}

export function VoiceFlowChat() {
  const scriptRef = useRef<HTMLScriptElement | null>(null);
  const isInitializedRef = useRef(false);

  useEffect(() => {
    if (isInitializedRef.current) {
      return;
    }

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.onload = () => {
      if (window.voiceflow?.chat && !isInitializedRef.current) {
        window.voiceflow.chat.load({
          verify: { projectID: '6739c8de5f1ba567d7b24181' },
          url: 'https://general-runtime.voiceflow.com',
          versionID: 'production'
        });
        isInitializedRef.current = true;
      }
    };
    script.src = 'https://cdn.voiceflow.com/widget/bundle.mjs';
    
    scriptRef.current = script;
    document.body.appendChild(script);

    return () => {
      if (scriptRef.current && document.body.contains(scriptRef.current)) {
        document.body.removeChild(scriptRef.current);
        isInitializedRef.current = false;
      }
    };
  }, []);

  return null;
}