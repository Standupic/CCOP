import type { ComponentType } from 'react';
import React, { useState } from 'react';
import type { AppContextType, CardsSearchState } from 'src/shared/hooks/useAppContext';
import { AppContext } from 'src/shared/hooks/useAppContext';

export const withContext = <P,>(WrappedComponent: ComponentType<P>): ComponentType<P> =>
    function ContextProviderHOC(props) {
        const [cardsSeachState, setCardsSeachState] = useState<CardsSearchState>({
            cardNum: '',
        });

        const updateCardNum = (newCardNum: string) => {
            setCardsSeachState((prevState) => ({
                ...prevState,
                cardNum: newCardNum,
            }));
        };

        const contextValue: AppContextType = {
            cardsSearchState: cardsSeachState,
            cardsSearchActions: {
                updateCardNum,
            },
        };

        return (
            <AppContext.Provider value={contextValue}>
                <WrappedComponent {...props} />
            </AppContext.Provider>
        );
    };
