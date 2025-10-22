import type { FC } from 'react';
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';

import { useGetCardOperations } from '~/shared/api/useGetCardOperations';
import { Loader } from '~/widgets/CardsTable/CardsTable.styles';
import { OperationsTable } from '~/widgets/OperationsTable';

import type { OperationsSearchDto } from '../../shared/types/OperationsApi.types';

const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
`;

export const CardDetailsOperations: FC = () => {
    const { cardId } = useParams();
    const [operationsFilter] = useState<OperationsSearchDto>({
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
                    <OperationsTable operations={operations?.items ?? []} />
                </>
            )}
        </Wrapper>
    );
};
