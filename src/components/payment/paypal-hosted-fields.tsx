import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

// declare global {
//   interface Window {
//     paypal: Window['paypal'] & {
//       HostedFields: {
//         isEligible: () => boolean;
//         render: (config: {
//           createOrder: () => Promise<string>;
//           styles: Record<string, any>;
//           fields: {
//             number: { selector: string; placeholder?: string };
//             cvv: { selector: string; placeholder?: string };
//             expirationDate: { selector: string; placeholder?: string };
//           };
//         }) => Promise<{
//           submit: () => Promise<void>;
//           getState: () => any;
//         }>;
//       };
//     };
//   }
// }

interface PayPalHostedFieldsProps {
  amount: number;
  productId: string;
  feeType: 'rdc' | 'std';
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export function PayPalHostedFields({
  amount,
  productId,
  feeType,
  onSuccess,
  onError,
}: PayPalHostedFieldsProps) {
  const [loading, setLoading] = useState(false);
  const [hostedFields, setHostedFields] = useState<any>(null);
  const cardNumberRef = useRef<HTMLDivElement>(null);
  const cardCvvRef = useRef<HTMLDivElement>(null);
  const cardExpirationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.paypal?.HostedFields?.isEligible()) {
      console.error('PayPal Hosted Fields are not eligible');
      return;
    }

    const initHostedFields = async () => {
      try {
        const hostedFieldsInstance = await window.paypal.HostedFields.render({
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
          styles: {
            input: {
              'font-size': '16px',
              'font-family': 'system-ui, sans-serif',
              color: 'rgb(51, 51, 51)',
            },
            ':focus': {
              color: 'black',
            },
            '.valid': {
              color: 'rgb(34, 197, 94)',
            },
            '.invalid': {
              color: 'rgb(239, 68, 68)',
            },
          },
          fields: {
            number: {
              selector: '#card-number',
              placeholder: 'Card Number',
            },
            cvv: {
              selector: '#card-cvv',
              placeholder: 'CVV',
            },
            expirationDate: {
              selector: '#card-expiration',
              placeholder: 'MM/YY',
            },
          },
        });

        setHostedFields(hostedFieldsInstance);
      } catch (error) {
        console.error('PayPal Hosted Fields render error:', error);
        onError?.(error as Error);
      }
    };

    initHostedFields();
  }, [productId, feeType, onError]);

  const handleSubmit = async () => {
    if (!hostedFields) return;

    setLoading(true);
    try {
      await hostedFields.submit();
      onSuccess?.();
    } catch (error) {
      console.error('PayPal payment failed:', error);
      onError?.(error as Error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4">
        <div className="space-y-2">
          <label htmlFor="card-number" className="text-sm font-medium text-gray-700">
            Card Number
          </label>
          <div
            id="card-number"
            ref={cardNumberRef}
            className="h-10 px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="card-expiration" className="text-sm font-medium text-gray-700">
              Expiration
            </label>
            <div
              id="card-expiration"
              ref={cardExpirationRef}
              className="h-10 px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="card-cvv" className="text-sm font-medium text-gray-700">
              CVV
            </label>
            <div
              id="card-cvv"
              ref={cardCvvRef}
              className="h-10 px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
        </div>
      </div>
      <Button
        type="button"
        onClick={handleSubmit}
        disabled={loading || !hostedFields}
        className="w-full"
      >
        {loading ? 'Processing...' : `Pay ${new Intl.NumberFormat('fr-FR', {
          style: 'currency',
          currency: 'EUR',
        }).format(amount)}`}
      </Button>
    </div>
  );
}
