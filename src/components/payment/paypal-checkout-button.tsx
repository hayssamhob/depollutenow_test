import { useEffect, useRef } from 'react';

import { PayPalCheckoutButtonProps } from '../../types/paypal';

export function PayPalCheckoutButton({
  amount,
  productId,
  feeType,
  accountEmail,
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
              accountEmail,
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
  }, [amount, productId, feeType, accountEmail, onSuccess, onError]);

  return <div ref={paypalRef} className="w-full" />;
}
