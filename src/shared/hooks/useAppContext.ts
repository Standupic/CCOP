import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import { createContext, useContext } from 'react';

export interface CardsSearchState {
    cardNum: string;
}

export interface CardsSearchActions {
    updateCardNum: (newCardNum: string) => void;
}

export interface ErmoState {
    ermoProps?: ErmoFederatedMenuHandlerProps;
}

export interface ErmoActions {
    setProps: (ermoProps: ErmoFederatedMenuHandlerProps) => void;
}

export interface AppContextType {
    cardsSearchState: CardsSearchState;
    cardsSearchActions: CardsSearchActions;
    ermoState?: ErmoState;
    ermoActions?: ErmoActions;
}

export const AppContext = createContext<AppContextType>({
    cardsSearchState: { cardNum: '' },
    cardsSearchActions: { updateCardNum: () => null },
});

export const useAppContext = (): AppContextType => useContext(AppContext);
