import React from 'react';

import { OperationsForm } from '~/widgets/OperationsForm';
import { OperationsTable } from '~/widgets/OperationsTable';

import * as Styles from './OperationsSearchUI.styles';

export const OperationsSearchUI = (): JSX.Element => {
    return (
        <Styles.Box>
            <Styles.Form>
                <OperationsForm />
            </Styles.Form>
            <Styles.Table>
                <OperationsTable />
            </Styles.Table>
        </Styles.Box>
    );
};
