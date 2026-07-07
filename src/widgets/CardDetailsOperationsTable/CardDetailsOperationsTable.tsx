import type { FC, ReactNode } from 'react';
import React from 'react';
import { useParams } from 'react-router-dom';
import type { OperationItemDto } from 'src/shared/model';
import { useCardDetailsOperationsStore } from 'src/shared/store/useCardDetailsOperationsStore';
import { routeUtils } from 'src/shared/utils/routesUtils';

import { useGetOperationsCardDetails } from '~/shared/api/useGetOperationsCardDetails';
import type { WrColumnType, WrTableRowType } from '~/shared/ui/AdmiralWrappers';
import { WrLink, WrPaginationOne, WrPill, WrTable } from '~/shared/ui/AdmiralWrappers';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { LoadingScreen } from '~/shared/ui/LoadingScreen/LoadingScreen';
import { ReversalModal } from '~/widgets/ReversalModal';

const columnList: (cardId: string) => WrColumnType[] = (cardId: string) => [
    {
        name: 'dpan',
        title: 'Карта',
        width: 104,
        renderCell(dpan: string, row: WrTableRowType & OperationItemDto): React.ReactNode {
            return (
                <WrLink to={routeUtils.createCardDetailsOperationDetailsRoute(cardId, row.operationId)}>{dpan}</WrLink>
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
    },
    {
        name: 'transactionAmountValue',
        title: 'Сумма транзакции',
        width: 157,
    },
    {
        name: 'transactionAmountCurrency',
        title: 'Валюта транзакции',
        width: 161,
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
    // {
    //     name: 'action',
    //     title: 'Действия',
    //     renderCell(_, row: IOperation): ReactNode {
    //         return <ReversalButton transactionLifePhase={row.transactionLifePhase} id={row.id} />;
    //     },
    //     width: 123,
    // },
];

/**
 * Компонент для отображения таблицы операций по карте в деталях карты.
 * @deprecated Использовал единый компонент OperationsTable.
 * В случае если будет необходимость в сильном разделении логики,
 * то можно вернуться к использованию этого компонента,
 * в ином случае удалить в одной из будущих версий.
 * @returns Возвращает JSX элемент с таблицей операций.
 */
export const CardDetailsOperationsTable: FC = () => {
    const { data, isError, isLoading } = useGetOperationsCardDetails();
    const [pagination, setPage, setPageSize, setSearchEnabled] = useCardDetailsOperationsStore((state) => [
        state.pagination,
        state.setPage,
        state.setPageSize,
        state.setSearchEnabled,
    ]);
    const { cardId } = useParams() as { cardId: string };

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
        if (pagination.pageNumber != event.page) {
            setPage(event.page);
        } else if (pagination.pageSize != event.pageSize) {
            setPageSize(event.pageSize);
        }
        setSearchEnabled(true);
    };

    return (
        <>
            <WrTable columnList={columnList(cardId)} data={data?.itemsList} idKey='operationId' />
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
