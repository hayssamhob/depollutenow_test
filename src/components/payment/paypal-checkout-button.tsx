import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    paypal: {
      Buttons: (config: {
        style: {
          layout: string;
          color: string;
          shape: string;
          label: string;
        };
        createOrder: () => Promise<string>;
        onApprove: (data: any) => Promise<void>;
        onError: (err: Error) => void;
      }) => {
        render: (element: HTMLElement) => Promise<void>;
        close: () => void;
      };
    };
  }
}

interface PayPalCheckoutButtonProps {
  amount: number;
  productId: string;
  feeType: 'rdc' | 'std';
  onSuccess?: (orderId: string) => void;
  onError?: (error: Error) => void;
}

export function PayPalCheckoutButton({
  amount,
  productId,
  feeType,
  onSuccess,
  onError,
}: PayPalCheckoutButtonProps) {
  const paypalRef = useRef<HTMLDivElement>(null);
  const buttonInstance = useRef<{ close: () => void } | null>(null);

  useEffect(() => {
    if (!paypalRef.current) return;

    // Cleanup previous button instance if it exists
    if (buttonInstance.current) {
      buttonInstance.current.close();
      buttonInstance.current = null;
    }

    const button = window.paypal.Buttons({
      style: {
        layout: 'vertical',
        color: 'blue',
        shape: 'rect',
        label: 'paypal'
      },
      createOrder: async () => {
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
      onApprove: async (data) => {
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

          // Attendre un court instant pour que PayPal finisse son traitement
          setTimeout(() => {
            onSuccess?.(data.orderID);
          }, 1000);
        } catch (error) {
          console.error('PayPal capture failed:', error);
          onError?.(error as Error);
        }
      },
      onError: (err: Error) => {
        console.error('PayPal error:', err);
        onError?.(err);
      },
    });

    buttonInstance.current = button;
    button.render(paypalRef.current);

    return () => {
      if (buttonInstance.current) {
        buttonInstance.current.close();
        buttonInstance.current = null;
      }
    };
  }, [amount, productId, feeType, onSuccess, onError]);

  return <div ref={paypalRef} className="w-full" />;
}
