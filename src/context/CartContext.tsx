"use client";

import React, { createContext, useContext, useState } from "react";

interface CartContextType {
  isConsultationOpen: boolean;
  consultationType: string;
  openConsultation: (type?: string) => void;
  closeConsultation: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [consultationType, setConsultationType] = useState("Modular Kitchen");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const openConsultation = (type = "Modular Kitchen") => {
    setConsultationType(type);
    setIsConsultationOpen(true);
  };

  const closeConsultation = () => setIsConsultationOpen(false);

  return (
    <CartContext.Provider
      value={{
        isConsultationOpen,
        consultationType,
        openConsultation,
        closeConsultation,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
