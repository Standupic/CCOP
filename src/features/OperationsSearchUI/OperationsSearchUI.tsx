import React, { useState } from 'react';

import { useGetOperations } from '~/shared/api/useGetOperations';
import { WrPaginationOne } from '~/shared/ui/AdmiralWrappers';
import { Box } from '~/shared/ui/Box';
import { ItemsCount } from '~/shared/ui/ItemsCount';
import { OperationsForm } from '~/widgets/OperationsForm';
import { OperationsTable } from '~/widgets/OperationsTable';

import type { PaginationDto, SortingDto } from '../../shared/types/Common.types';
import type { IOperation, OperationsFilterDto } from '../../shared/types/OperationsApi.types';
import { TransactionalCurrency } from '../../shared/types/OperationsApi.types';
import * as Styles from './OperationsSearchUI.styles';

const mockOperations: IOperation[] = [
    {
        id: '22ad7fa9-9a60-4f45-8df3-aa8b88527880',
        dpan: '1111-1111-1111-1111-1111',
        maskedPan: '2442490482734665',
        transactionLifePhase: 'AUTH',
        transactionLocalDateTime: '2025-04-25T11:38:19.000+03:00',
        rrn: '513413504695',
        authorizationCode: 'D4HJ91',
        arn: '79999995217716170000069',
        paymentSystem: 'MIR',
        transactionAmountValue: '500000.00',
        transactionAmountCurrency: TransactionalCurrency.RUB,
    },
    {
        id: '22ad7fa9-9a60-4145-8df3-aa8b885f7880',
        dpan: '2222-2222-2222-2222-2222',
        maskedPan: '2442490482734665',
        transactionLifePhase: 'AUTH',
        transactionLocalDateTime: '2025-04-25T11:38:19.000+03:00',
        rrn: '513413504695',
        authorizationCode: 'D4HJ91',
        arn: '79999995217716170000069',
        paymentSystem: 'MIR',
        transactionAmountValue: '500000.00',
        transactionAmountCurrency: TransactionalCurrency.RUB,
    },
    {
        id: '22ad3fa9-9a60-4f45-8df3-aa8b885f7880',
        dpan: '3333-3333-3333-3333-3333',
        maskedPan: '2442490482734665',
        transactionLifePhase: 'PRESENTMENT',
        transactionLocalDateTime: '2025-04-25T11:38:19.000+03:00',
        rrn: '513413504695',
        authorizationCode: 'D4HJ91',
        arn: '79999995217716170000069',
        paymentSystem: 'MIR',
        transactionAmountValue: '500000.00',
        transactionAmountCurrency: TransactionalCurrency.RUB,
    },
];

export const OperationsSearchUI = (): JSX.Element => {
    const [filter, setFilters] = useState<OperationsFilterDto>({
        cardId: '',
        from: '',
        to: '',
    });

    const [sort, setSortedOperations] = useState<SortingDto[]>([]);
    const [pagination, setPagination] = useState<PaginationDto>({
        pageNumber: 1,
        pageSize: 10,
        totalItems: 10,
        totalPages: 1,
    });

    let { data: operations, isFetching } = useGetOperations({ filter, pagination, sort });

    if (!operations?.items) {
        operations = {
            items: mockOperations,
        };
    }

    return (
        <Box>
            <Styles.Form>
                <OperationsForm />
            </Styles.Form>
            <ItemsCount>{operations?.items.length ? `Найдено ${operations?.items.length} результат` : ''}</ItemsCount>
            <Styles.Table>
                <OperationsTable operations={operations?.items ?? []} />
            </Styles.Table>

            <WrPaginationOne
                onChange={console.log}
                page={pagination?.pageNumber}
                pageSize={pagination?.pageSize}
                totalItems={operations?.items.length ?? 0}
                pageSizes={[10, 25, 50]}
            />
        </Box>
    );
};
