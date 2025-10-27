import type { FC, ReactNode } from 'react';
import React from 'react';

import type { WrColumnType } from '~/shared/ui/AdmiralWrappers';
import { WrLink, WrPill, WrTable } from '~/shared/ui/AdmiralWrappers';
import { ReversalButton } from '~/widgets/OperationsTable/ReversalButton';
import { ReversalModal } from '~/widgets/ReversalModal';

import { ReadableCurrency } from '../../shared/constants/readableCurrency';
import type { IOperation, TransactionalCurrency } from '../../shared/types/OperationsApi.types';

interface CardOperationsTableProps {
    operations: IOperation[];
}

const columnList: WrColumnType[] = [
    {
        name: 'dpan',
        title: 'Карта',
        width: 104,
        renderCell(dpan: string): React.ReactNode {
            return (
                <WrLink href={`/AdministrationOfCardTransactions/${dpan}/details/`} style={{ textWrap: 'nowrap' }}>
                    {dpan}
                </WrLink>
            );
        },
    },
    {
        name: 'arn',
        title: 'ARN',
        renderCell(arn: string): React.ReactNode {
            return <WrLink href={`/AdministrationOfCardTransactions/operations/${arn}/details/`}>{arn}</WrLink>;
        },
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
        renderCell(transactionAmountValue: string): ReactNode {
            return <>{transactionAmountValue}</>;
        },
    },
    {
        name: 'transactionAmountCurrency',
        title: 'Валюта транзакции',
        width: 161,
        renderCell(transactionAmountCurrency: TransactionalCurrency): ReactNode {
            return <>{ReadableCurrency[transactionAmountCurrency]}</>;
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
        renderCell(_, row: IOperation): ReactNode {
            return <ReversalButton transactionLifePhase={row.transactionLifePhase} id={row.id} />;
        },
        width: 123,
    },
];

export const OperationsTable: FC<CardOperationsTableProps> = ({ operations }) => {
    return (
        <>
            <WrTable columnList={columnList} rowList={operations} />

            <ReversalModal />
        </>
    );
};
