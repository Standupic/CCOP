import { ServiceCheckSolid } from '@admiral-ds/icons';
import { typography } from '@admiral-ds/react-ui';
import React from 'react';
import styled from 'styled-components';

import type { MaskingType } from '~/shared/utils/stringUtils';
import { generateMaskedValue } from '~/shared/utils/stringUtils';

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
    overflow-wrap: anywhere;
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

interface DetailsFieldProps {
    label: string;
    value?: string | number;
    icon?: IconType;
    isMasked?: boolean;
    maskType?: MaskingType;
}

const iconsObj: Record<IconType, React.ReactNode> = {
    check: (
        <CheckIconContainer>
            <ServiceCheckSolid width={18} />
        </CheckIconContainer>
    ),
};

export const DetailsField = ({ value, label, icon, isMasked = false, maskType }: DetailsFieldProps): JSX.Element => {
    const emptyValue = '-';
    const showValue = value === undefined || value === '' ? emptyValue : value;
    const maskedValue = generateMaskedValue(value, maskType);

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
