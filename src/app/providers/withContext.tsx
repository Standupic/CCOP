import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import type { ComponentType } from 'react';
import React, { useState } from 'react';
import type { AppContextType, CardsSearchState } from 'src/shared/hooks/useAppContext';
import { AppContext } from 'src/shared/hooks/useAppContext';

export const withContext = <P,>(WrappedComponent: ComponentType<P>): ComponentType<P> =>
    function ContextProviderHOC(props) {
        const [cardsSeachState, setCardsSeachState] = useState<CardsSearchState>({
            cardNum: '',
        });

        const [ermoProps, setErmoProps] = useState<ErmoFederatedMenuHandlerProps | undefined>(undefined);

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
            ermoState: { ermoProps },
            ermoActions: { setProps: setErmoProps },
        };

        return (
            <AppContext.Provider value={contextValue}>
                <WrappedComponent {...props} />
            </AppContext.Provider>
        );
    };
