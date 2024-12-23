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
      HostedFields: {
        isEligible: () => boolean;
        render: (config: {
          createOrder: () => Promise<string>;
          styles: Record<string, any>;
          fields: {
            number: { selector: string; placeholder?: string };
            cvv: { selector: string; placeholder?: string };
            expirationDate: { selector: string; placeholder?: string };
          };
        }) => Promise<{
          submit: () => Promise<void>;
          getState: () => any;
        }>;
      };
    };
  }
}

export interface PayPalCheckoutButtonProps {
  amount: number;
  productId: string;
  feeType: string;
  accountEmail: string;
  onSuccess: (orderId: string) => void;
  onError: (error: Error) => void;
}

export {};
