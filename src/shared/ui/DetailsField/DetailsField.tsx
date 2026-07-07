import { ServiceCheckSolid } from '@admiral-ds/icons';
import { typography } from '@admiral-ds/react-ui';
import React, { useMemo } from 'react';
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

interface CommonDetailsFieldProps {
    label: string;
    icon?: IconType;
    isMasked?: boolean;
}

type GenericDetailsFieldProps = {
    maskType?: Exclude<MaskingType, 'LAST_NAME'>;
    value?: string | number;
    first_name?: never;
    mid_name?: never;
    last_name?: never;
} & CommonDetailsFieldProps;

type FullNameDetailsFieldProps = {
    maskType: Extract<MaskingType, 'LAST_NAME'>;
    first_name?: string;
    mid_name?: string;
    last_name?: string;
    value?: never;
} & CommonDetailsFieldProps;

type DetailsFieldProps = GenericDetailsFieldProps | FullNameDetailsFieldProps;

const iconsObj: Record<IconType, React.ReactNode> = {
    check: (
        <CheckIconContainer>
            <ServiceCheckSolid width={18} />
        </CheckIconContainer>
    ),
};

export const DetailsField = ({
    value,
    label,
    icon,
    isMasked = false,
    maskType,
    first_name,
    last_name,
    mid_name,
}: DetailsFieldProps): JSX.Element => {
    const emptyValue = '-';
    const showValue = useMemo(() => {
        if (maskType === 'LAST_NAME') {
            return `${last_name} ${first_name} ${mid_name}`;
        }
        return value === undefined || value === '' ? emptyValue : value;
    }, [first_name, last_name, maskType, mid_name, value]);
    const maskedValue = useMemo(() => {
        if (maskType === 'LAST_NAME') {
            return `${generateMaskedValue(last_name, maskType)} ${first_name} ${mid_name}`;
        }
        return generateMaskedValue(value, maskType);
    }, [first_name, last_name, maskType, mid_name, value]);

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
