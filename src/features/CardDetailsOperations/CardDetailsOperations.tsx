import type { FC } from 'react';
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';

import { useGetCardOperations } from '~/shared/api/useGetCardOperations';
import { CardOperationsTable } from '~/widgets/CardOperationsTable';
import { Loader } from '~/widgets/CardsTable/CardsTable.styles';

import type { CardOperationsSearchDto } from '../../shared/types/OperationsApi.types';

const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
`;

export const CardDetailsOperations: FC = () => {
    const { cardId } = useParams();
    const [operationsFilter] = useState<CardOperationsSearchDto>({
        filter: {
            cardId: cardId ?? '',
            from: '',
            to: '',
        },
    });
    const { data: operations, isFetching } = useGetCardOperations(operationsFilter);

    return (
        <Wrapper>
            <p>Search</p>
            {isFetching ? (
                <Loader />
            ) : (
                <>
                    <CardOperationsTable operations={operations?.items ?? []} />
                </>
            )}
        </Wrapper>
    );
};
