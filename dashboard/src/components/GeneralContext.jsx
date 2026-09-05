import {
  createContext,
  useCallback,
  useMemo,
  useState,
} from "react";

import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow";

const GeneralContext = createContext({
  openBuyWindow: () => {},
  closeBuyWindow: () => {},
  openSellWindow: () => {},
  closeSellWindow: () => {},
});

export const GeneralContextProvider = ({ children }) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [isSellWindowOpen, setIsSellWindowOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");

  const openBuyWindow = useCallback((uid) => {
    setSelectedStockUID(uid);
    setIsBuyWindowOpen(true);
  }, []);

  const closeBuyWindow = useCallback(() => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
  }, []);

  const openSellWindow = useCallback((uid) => {
    setSelectedStockUID(uid);
    setIsSellWindowOpen(true);
  }, []);

  const closeSellWindow = useCallback(() => {
    setIsSellWindowOpen(false);
    setSelectedStockUID("");
  }, []);

  const contextValue = useMemo(
    () => ({
      openBuyWindow,
      closeBuyWindow,
      openSellWindow,
      closeSellWindow,
    }),
    [
      openBuyWindow,
      closeBuyWindow,
      openSellWindow,
      closeSellWindow,
    ]
  );

  return (
    <GeneralContext.Provider value={contextValue}>
      {children}

      {isBuyWindowOpen && (
        <BuyActionWindow uid={selectedStockUID} />
      )}

      {isSellWindowOpen && (
        <SellActionWindow uid={selectedStockUID} />
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;