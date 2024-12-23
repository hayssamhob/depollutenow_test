import { useEffect } from 'react';

export function CSRPriceWidget() {
  useEffect(() => {
    // Remove any existing script
    const existingScript = document.getElementById('coingecko-widget-script');
    if (existingScript) {
      existingScript.remove();
    }

    // Load CoinGecko widget script
    const script = document.createElement('script');
    script.id = 'coingecko-widget-script';
    script.src = 'https://widgets.coingecko.com/coingecko-coin-price-marquee-widget.js';
    script.async = true;
    document.body.appendChild(script);

    // Load price chart widget script
    const chartScript = document.createElement('script');
    chartScript.id = 'coingecko-chart-script';
    chartScript.src = 'https://widgets.coingecko.com/coingecko-coin-price-chart-widget.js';
    chartScript.async = true;
    document.body.appendChild(chartScript);

    return () => {
      // Cleanup
      const script = document.getElementById('coingecko-widget-script');
      const chartScript = document.getElementById('coingecko-chart-script');
      if (script) script.remove();
      if (chartScript) chartScript.remove();
    };
  }, []);

  return (
    <div className="space-y-4">
      <coingecko-coin-price-marquee-widget 
        coin-ids="csr" 
        currency="usd" 
        background-color="#ffffff" 
        locale="en"
      />
      <coingecko-coin-price-chart-widget  
        coin-id="csr" 
        currency="usd" 
        height="300" 
        locale="en"
      />
    </div>
  );
}
