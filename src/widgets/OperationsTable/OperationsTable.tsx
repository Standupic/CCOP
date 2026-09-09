import type { FC, ReactNode } from 'react';
import React from 'react';
import { useParams } from 'react-router-dom';
import {
    useOperationsTableQuery,
    useOperationsTableStore,
} from 'src/shared/hooks/useOperationsTable';
import { useTableSorting } from 'src/shared/hooks/useTableSorting';
import type { OperationItemDto } from 'src/shared/model';
import { routeUtils } from 'src/shared/utils/routesUtils';

import type { WrColumnType, WrTableRowType } from '~/shared/ui/AdmiralWrappers';
import { WrLink, WrPaginationOne, WrPill, WrTable } from '~/shared/ui/AdmiralWrappers';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { LoadingScreen } from '~/shared/ui/LoadingScreen/LoadingScreen';
import { formatDate } from '~/shared/utils/dateUtils';
import { ReversalModal } from '~/widgets/ReversalModal';

import { ReversalButton } from '../ReversalButton';

const columnList = (cardId?: string): WrColumnType[] => [
    {
        name: 'dpan',
        title: 'Карта',
        width: 104,
        renderCell(dpan: string, row: WrTableRowType & OperationItemDto): React.ReactNode {
            if (cardId) {
                return (
                    <WrLink to={routeUtils.createCardDetailsOperationDetailsRoute(cardId, row.operationId)}>
                        {dpan ? dpan : 'Карта отсутсвует'}
                    </WrLink>
                );
            }
            return (
                <WrLink to={routeUtils.createOperationDetailsRoute(row.operationId)}>
                    {dpan ? dpan : 'Карта отсутсвует'}
                </WrLink>
            );
        },
    },
    {
        name: 'arn',
        title: 'ARN',
        width: 205,
    },
    {
        name: 'rrn',
        title: 'RRN',
        width: 140,
    },
    {
        name: 'transactionLocalDateTime',
        title: 'Дата и время операции',
        width: 190,
        renderCell(date: string): ReactNode {
            return formatDate(date);
        },
    },
    {
        name: 'transactionAmountValue',
        title: 'Сумма транзакции',
        width: 157,
        renderCell(_, row: WrTableRowType & OperationItemDto): ReactNode {
            return row.transactionAmount?.value;
        },
    },
    {
        name: 'transactionAmountCurrency',
        title: 'Валюта транзакции',
        width: 161,
        renderCell(_, row: WrTableRowType & OperationItemDto): ReactNode {
            return row.transactionAmount?.currency;
        },
    },
    {
        name: 'authorizationCode',
        title: 'Код авторизации',
        width: 140,
    },
    {
        name: 'transactionLifePhase',
        title: 'Фаза ЖЦ транзакции',
        renderCell(phase: string): ReactNode {
            return <WrPill backgroundColor='Cyan/Cyan 70' fontColor='Special/Static White' text={phase} />;
        },
        width: 174,
    },
    {
        name: 'action',
        title: 'Действия',
        renderCell(_, row: WrTableRowType & OperationItemDto): ReactNode {
            return (
                <ReversalButton
                    id={row.operationId}
                    operationStatus={row.operationStatus}
                    transactionKind={row.transactionKind}
                    isReversalTransaction={row.isReversalTransaction}
                    transactionClearingAmount={row.transactionClearingAmount}
                    appearance='ghost'
                />
            );
        },
        width: 123,
    },
    {
        name: 'transactionKind',
        title: 'Тип операции',
    },
    {
        name: 'operationStatus',
        title: 'Статус операции',
    },
    // {
    //     name: 'transactionKind',
    //     title: 'Проводка',
    // },
    {
        name: 'isReversalTransaction',
        title: 'Reversal',
    },
];

export const OperationsTable: FC = () => {
    const { data, isError, isLoading } = useOperationsTableQuery()();

    const [sorting, setSorting, resetSorting, pagination, setPage, setPageSize, setSearchEnabled] =
        useOperationsTableStore()((state) => [
            state.sorting,
            state.setSorting,
            state.resetSorting,
            state.pagination,
            state.setPage,
            state.setPageSize,
            state.setSearchEnabled,
        ]);

    const { onSortChange } = useTableSorting({ sorting, setSorting, resetSorting, setSearchEnabled });

    const { cardId } = useParams();

    if (!data) {
        return null;
    }

    if (isLoading) {
        return <LoadingScreen />;
    }

    if (isError) {
        return <ErrorScreen errorMessage='Произошла ошибка' />;
    }

    const handlePaginationChange = (event: { page: number; pageSize: number }) => {
        if (pagination.pageNumber !== event.page) {
            setPage(event.page);
        } else if (pagination.pageSize !== event.pageSize) {
            setPageSize(event.pageSize);
        }
        setSearchEnabled(true);
    };

    return (
        <>
            <WrTable
                columnList={columnList(cardId)}
                data={data?.itemsList}
                idKey='operationId'
                onSortChange={onSortChange}
            />
            <WrPaginationOne
                onChange={handlePaginationChange}
                page={pagination.pageNumber}
                pageSize={pagination.pageSize}
                pageSizes={[10, 20, 30]}
                totalItems={pagination.totalItems ?? data.itemsList.length}
            />

            <ReversalModal />
        </>
    );
};
