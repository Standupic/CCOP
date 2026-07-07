import React from 'react';

import { WrSpinner } from '../AdmiralWrappers';
import * as Styles from './LoadingScreen.styles';

export const LoadingScreen = (): JSX.Element => {
    return (
        <Styles.Container>
            <WrSpinner dimension='xl' />
        </Styles.Container>
    );
};
