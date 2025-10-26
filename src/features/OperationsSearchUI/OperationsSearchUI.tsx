import React, { useState } from 'react';

import { useGetOperations } from '~/shared/api/useGetOperations';
import { OperationsForm } from '~/widgets/OperationsForm';
import { OperationsTable } from '~/widgets/OperationsTable';

import type { OperationsSearchDto } from '../../shared/types/OperationsApi.types';
import * as Styles from './OperationsSearchUI.styles';

export const OperationsSearchUI = (): JSX.Element => {
    const [operationsFilter] = useState<OperationsSearchDto>({
        filter: {
            cardId: '',
            from: '',
            to: '',
        },
    });
    const { data: operations, isFetching } = useGetOperations(operationsFilter);

    return (
        <Styles.Box>
            <Styles.Form>
                <OperationsForm />
            </Styles.Form>
            <Styles.Table>
                <OperationsTable operations={operations?.items ?? []} />
            </Styles.Table>
        </Styles.Box>
    );
};
