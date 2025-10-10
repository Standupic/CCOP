import { typography } from '@admiral-ds/react-ui';
import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    gap: 4;
    padding: 0px;
`;

const Label = styled.div`
    ${typography['Body/Body 2 Long']};
    color: ${(p) => p.theme.color['Neutral/Neutral 50']};
`;

const Value = styled.div`
    ${typography['Body/Body 2 Long']};
`;

interface DetailsFieldProps {
    label: string;
    value?: string;
}

export const DetailsField = ({ value, label }: DetailsFieldProps): JSX.Element => {
    return (
        <Container>
            <Label>{label}</Label> <Value>{value || '-'}</Value>
        </Container>
    );
};
