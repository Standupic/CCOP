import type { FC } from 'react';
import React from 'react';
import styled from 'styled-components';

import { useGetOperations } from '~/shared/api/useGetOperations';
import { Loader } from '~/widgets/CardsTable/CardsTable.styles';
import { OperationsTable } from '~/widgets/OperationsTable';

const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
`;

export const CardDetailsOperations: FC = () => {
    const { data: operations, isFetching } = useGetOperations();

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
