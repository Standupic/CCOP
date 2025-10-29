import { createContext, useContext } from 'react';

export interface CardsSearchState {
    cardNum: string;
}

export interface CardsSearchActions {
    updateCardNum: (newCardNum: string) => void;
}

export interface AppContextType {
    cardsSearchState: CardsSearchState;
    cardsSearchActions: CardsSearchActions;
}

export const AppContext = createContext<AppContextType>({
    cardsSearchState: { cardNum: '' },
    cardsSearchActions: { updateCardNum: () => null },
});

export const useAppContext = (): AppContextType => useContext(AppContext);
