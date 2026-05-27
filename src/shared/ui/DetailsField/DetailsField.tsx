import { ServiceCheckSolid } from '@admiral-ds/icons';
import { typography } from '@admiral-ds/react-ui';
import React from 'react';
import styled from 'styled-components';

type IconType = 'check';

const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    gap: 4;
    padding: 0px;
`;

const ValueContainer = styled.div`
    display: flex;
    flex-direction: row;
    gap: 4px;
`;

const Label = styled.div`
    ${typography['Body/Body 2 Long']};
    color: ${(p) => p.theme.color['Neutral/Neutral 50']};
`;

const Value = styled.div`
    ${typography['Body/Body 2 Long']};
`;

const CheckIconContainer = styled.div`
    *[fill^='#'] {
        fill: ${(p) => p.theme.color['Success/Success 50 Main']};
    }
`;

function generateRandomStarString(): string {
    const minLength = 5;
    const maxLength = 10;
    // eslint-disable-next-line sonarjs/pseudo-random
    const length = Math.floor(Math.random() * (maxLength - minLength + 1)) + minLength;
    return '*'.repeat(length);
}

interface DetailsFieldProps {
    label: string;
    value?: string | number;
    icon?: IconType;
    isMasked?: boolean;
}

const iconsObj: Record<IconType, React.ReactNode> = {
    check: (
        <CheckIconContainer>
            <ServiceCheckSolid width={18} />
        </CheckIconContainer>
    ),
};

export const DetailsField = ({ value, label, icon, isMasked = false }: DetailsFieldProps): JSX.Element => {
    const emptyValue = '-';
    const showValue = value === undefined || value === '' ? emptyValue : value;
    const maskedValue = generateRandomStarString();

    return (
        <Container>
            <Label>{label}</Label>
            <ValueContainer>
                {icon && iconsObj[icon]}
                <Value>{isMasked ? maskedValue : showValue}</Value>
            </ValueContainer>
        </Container>
    );
};
