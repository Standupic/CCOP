import type { FC } from 'react';
import React from 'react';

import { CardDetailsOperationsSearchForm } from '~/widgets/CardDetailsOperationsSearchForm';
import { CardDetailsOperationsTable } from '~/widgets/CardDetailsOperationsTable';

import * as Styles from './CardDetailsOperationsUI.styles';

export const CardDetailsOperationsUI: FC = () => {
    return (
        <Styles.Container>
            <Styles.Form>
                <CardDetailsOperationsSearchForm />
            </Styles.Form>
            <Styles.Table>
                <CardDetailsOperationsTable />
            </Styles.Table>
        </Styles.Container>
    );
};
