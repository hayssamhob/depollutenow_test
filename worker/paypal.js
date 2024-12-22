async function createPayPalOrder(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(
      JSON.stringify({ error: 'Invalid JSON body' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }

  const { productId, feeType } = body;

  if (!productId || !feeType) {
    return new Response(
      JSON.stringify({ error: 'productId and feeType are required' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }

  const products = [
    { id: 'pnp-10', name: 'PNP-10', price: 10, amplivoId: 131 },
    { id: 'pnp-50', name: 'PNP-50', price: 50, amplivoId: 130 },
    { id: 'pnp-100', name: 'PNP-100', price: 100, amplivoId: 120 },
    { id: 'pnp-200', name: 'PNP-200', price: 200, amplivoId: 121 },
    { id: 'pnp-300', name: 'PNP-300', price: 300, amplivoId: 122 },
    { id: 'pnp-500', name: 'PNP-500', price: 500, amplivoId: 124 },
    { id: 'pnp-1000', name: 'PNP-1,000', price: 1000, amplivoId: 129 },
    { id: 'pnp-2000', name: 'PNP-2,000', price: 2000, amplivoId: 134 },
    { id: 'pnp-5000', name: 'PNP-5,000', price: 5000, amplivoId: 137 },
    { id: 'pnp-10000', name: 'PNP-10,000', price: 10000, amplivoId: 142 },
    { id: 'pnp-50000', name: 'PNP-50,000', price: 50000, amplivoId: 144 },
    { id: 'pnp-100000', name: 'PNP-100,000', price: 100000, amplivoId: 145 },
  ];

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return new Response(
      JSON.stringify({ error: 'Invalid productId' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }

  const feeRate = feeType === 'std' ? 0.15 : feeType === 'rdc' ? 0.1 : null;

  if (feeRate === null) {
    return new Response(
      JSON.stringify({ error: 'Invalid feeType' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }

  const totalPrice = product.price + product.price * feeRate;
  const base64Credentials = btoa(`${env.PAYPAL_CLIENT_ID}:${env.PAYPAL_CLIENT_SECRET}`);

  try {
    const paypalResponse = await fetch(`${env.PAYPAL_API_URL}/v2/checkout/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${base64Credentials}`
      },
      body: JSON.stringify({
        intent: 'CAPTURE',
        application_context: {
          shipping_preference: 'NO_SHIPPING',
          user_action: 'PAY_NOW',
          brand_name: 'Depollute NOW',
          landing_page: 'BILLING',
        },
        purchase_units: [
          {
            amount: {
              currency_code: 'EUR',
              value: totalPrice.toFixed(2),
            },
            description: product.name,
            custom_id: product.amplivoId.toString(),
          }
        ]
      })
    });

    if (!paypalResponse.ok) {
      throw new Error(`PayPal API error: ${await paypalResponse.text()}`);
    }

    const paypalData = await paypalResponse.json();

    return new Response(JSON.stringify(paypalData), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': env.FRONTEND_URL
      }
    });
  } catch (error) {
    console.error('PayPal Order Error:', error.message);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': env.FRONTEND_URL
      }
    });
  }
}

async function capturePayPalOrder(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(
      JSON.stringify({ error: 'Invalid JSON body' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }

  const { orderId } = body;

  if (!orderId) {
    return new Response(
      JSON.stringify({ error: 'orderId is required' }),
      {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }

  const base64Credentials = btoa(`${env.PAYPAL_CLIENT_ID}:${env.PAYPAL_CLIENT_SECRET}`);

  try {
    const paypalResponse = await fetch(`${env.PAYPAL_API_URL}/v2/checkout/orders/${orderId}/capture`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${base64Credentials}`
      }
    });

    if (!paypalResponse.ok) {
      throw new Error(`PayPal API error: ${await paypalResponse.text()}`);
    }

    const paypalData = await paypalResponse.json();

    // TODO: Implement webhook to handle successful payment
    // The custom_id in paypalData.purchase_units[0].payments.captures[0].custom_id
    // contains the amplivoId that should be used to create the gift code

    return new Response(JSON.stringify(paypalData), {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': env.FRONTEND_URL
      }
    });
  } catch (error) {
    console.error('PayPal Capture Error:', error.message);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': env.FRONTEND_URL
      }
    });
  }
}

export { createPayPalOrder, capturePayPalOrder };
