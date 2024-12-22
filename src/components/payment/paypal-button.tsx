import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    paypal: {
      Buttons: (config: {
        createOrder: (data: any, actions: any) => Promise<string>;
        onApprove: (data: any, actions: any) => Promise<void>;
        onError: (err: Error) => void;
      }) => {
        render: (element: HTMLElement) => Promise<void>;
      };
    };
  }
}

interface PayPalButtonProps {
  amount: number;
  productId: string;
  feeType: 'rdc' | 'std';
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export function PayPalButton({ amount, productId, feeType, onSuccess, onError }: PayPalButtonProps) {
  const paypalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!paypalRef.current) return;

    const button = window.paypal.Buttons({
      createOrder: async (_, actions) => {
        try {
          const response = await fetch(`${import.meta.env.VITE_WORKER_URL}/create-paypal-order`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              productId,
              feeType,
            }),
          });

          if (!response.ok) {
            throw new Error('Failed to create PayPal order');
          }

          const order = await response.json();
          return order.id;
        } catch (error) {
          console.error('PayPal create order failed:', error);
          throw error;
        }
      },
      onApprove: async (data, actions) => {
        try {
          const response = await fetch(`${import.meta.env.VITE_WORKER_URL}/capture-paypal-order`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              orderId: data.orderID,
            }),
          });

          if (!response.ok) {
            throw new Error('Failed to capture PayPal order');
          }

          const details = await response.json();
          onSuccess?.();
          return details;
        } catch (error) {
          console.error('PayPal capture failed:', error);
          throw error;
        }
      },
      onError: (err: Error) => {
        console.error('PayPal error:', err);
        onError?.(err);
      },
    });

    button.render(paypalRef.current);

    return () => {
      // PayPal doesn't provide a way to cleanup rendered buttons
      if (paypalRef.current) {
        paypalRef.current.innerHTML = '';
      }
    };
  }, [amount, productId, feeType, onSuccess, onError]);

  return <div ref={paypalRef} />;
}
