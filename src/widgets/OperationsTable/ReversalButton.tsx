import { SystemUndoOutline } from '@admiral-ds/icons';
import { TextButton } from '@admiral-ds/react-ui';
import type { FC } from 'react';
import React from 'react';
import { useSearchParams } from 'react-router-dom';

interface ReversalButtonProps {
    id: string;
    transactionLifePhase: string;
}

export const ReversalButton: FC<ReversalButtonProps> = ({ transactionLifePhase, id }) => {
    const [searchParams, setSearchParams] = useSearchParams();

    return (
        <TextButton
            disabled={transactionLifePhase === 'PRESENTMENT'}
            text='Reversal'
            iconStart={<SystemUndoOutline />}
            onClick={() => {
                searchParams.set('modal', id);
                setSearchParams(searchParams);
            }}
        >
            Reversal
        </TextButton>
    );
};
