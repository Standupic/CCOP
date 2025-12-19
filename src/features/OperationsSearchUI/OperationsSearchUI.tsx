import React from 'react';

import { Box } from '~/shared/ui/Box';
import { OperationsForm } from '~/widgets/OperationsForm';

import * as Styles from './OperationsSearchUI.styles';

export const OperationsSearchUI = (): JSX.Element => {
    return (
        <Box>
            <Styles.Form>
                <OperationsForm />
            </Styles.Form>
        </Box>
    );
};
