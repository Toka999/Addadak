import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useTranslation } from "react-i18next";
import { X } from "lucide-react";

const stripePromise = loadStripe(
  "pk_test_51TuUv1ABQ9aIjWR8Vyf4w8Vb60hWdBjwfZFCxbbEhJS9o9wDr3M3H5EZbOOAuxBESxn4DGr3yYbVW3vS4BaYaaMB00qUDzwPnY"
);

interface CheckoutFormProps {
  onClose: () => void;
  onSuccess?: () => void;
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({ onClose, onSuccess }) => {
  const { t } = useTranslation();
  const stripe = useStripe();
  const elements = useElements();

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setIsProcessing(true);
    setErrorMessage(null);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/dashboard/credit`,
      },
      redirect: "if_required",
    });

    if (error) {
      setErrorMessage(error.message || t("payment.stripeError"));
      setIsProcessing(false);
    } else if (paymentIntent && paymentIntent.status === "succeeded") {
      onClose();
      if (onSuccess) {
        onSuccess();
      } else {
        window.location.reload();
      }
    } else {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PaymentElement />

      {errorMessage && (
        <p className="text-xs font-semibold text-red-500">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={!stripe || isProcessing}
        className="mt-4 w-full rounded-xl bg-[var(--color-secondary-purple,#8B5CF6)] py-3 text-sm font-bold text-white shadow-md transition-all hover:opacity-90 disabled:opacity-50"
      >
        {isProcessing ? t("payment.processing") : t("payment.payNow")}
      </button>
    </form>
  );
};

interface StripeModalProps {
  clientSecret: string;
  onClose: () => void;
  onSuccess?: () => void;
}

export const StripeModal: React.FC<StripeModalProps> = ({
  clientSecret,
  onClose,
  onSuccess,
}) => {
  const { t, i18n } = useTranslation();
  const locale = (i18n.language.toLowerCase().startsWith("ar") ? "ar" : "en") as
    | "ar"
    | "en";

  const options = {
    clientSecret,
    locale,
    appearance: {
      theme: "stripe" as const,
      variables: {
        colorPrimary: "#8B5CF6",
      },
    },
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    >
      <div className="custom-scrollbar relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-3">
          <h3 className="text-base font-bold text-gray-800">{t("payment.completePayment")}</h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <Elements stripe={stripePromise} options={options}>
          <CheckoutForm onClose={onClose} onSuccess={onSuccess} />
        </Elements>
      </div>
    </div>
  );
};
