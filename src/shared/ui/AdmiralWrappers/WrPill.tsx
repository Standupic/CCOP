// import { ServiceCheckSolid } from '@admiral-ds/icons';
import { Pill } from '@admiral-ds/react-ui';
import type { Ref } from 'react';
import React from 'react';
import styled, { css } from 'styled-components';

type Colors = 'Blue' | 'Purple' | 'Grey' | 'Green';

type Icons = 'check';

const getBackgroundColor = css<{ $color?: Colors }>`
    ${({ $color, theme }) => {
        switch ($color) {
            case 'Purple':
                return `${theme.color['Purple/Purple 20']}`;
            case 'Blue':
                return `${theme.color['Cyan/Cyan 70']}`;
            case 'Green':
                return `${theme.color['Success/Success 50 Main']}`;
            case 'Grey':
                return `${theme.color['Neutral/Neutral 10']}`;
            case undefined:
                return `${theme.color['Neutral/Neutral 10']}`;
            default:
                return `${theme.color['Neutral/Neutral 10']}`;
        }
    }}
`;

const getFontColor = css<{ $color?: Colors }>`
    ${({ $color, theme }) => {
        switch ($color) {
            case 'Purple':
                return `${theme.color['Purple/Purple 70']}`;
            case 'Blue':
                return `${theme.color['Special/Static White']}`;
            case 'Green':
                return `${theme.color['Special/Dark Static Neutral 00']}`;
            case 'Grey':
                return `${theme.color['Neutral/Neutral 90']}`;
            case undefined:
                return `${theme.color['Neutral/Neutral 90']}`;
            default:
                return `${theme.color['Neutral/Neutral 90']}`;
        }
    }}
`;

const stylesByStatusCssMixin = css<{ $color?: Colors }>`
    background-color: ${getBackgroundColor};
    color: ${getFontColor};
`;

const StatusPill = styled(Pill).attrs<{ $color?: Colors; 'data-status'?: Colors }>((p) => ({
    'data-status': p.$color,
}))<{ $color?: Colors }>`
    ${stylesByStatusCssMixin}
`;

// const StyledIcon = styled.div<{ $color?: Colors }>`
//     *[fill^='#'] {
//         fill: ${getFontColor};
//     }
// `;

// const iconSObj = {
//     check: <StyledIcon $color='Purple'>{ServiceCheckSolid}</StyledIcon>,
// };

interface WrPillProps {
    text: string;
    color?: Colors;
    icon?: Icons;
}

export const WrPill = React.forwardRef((props: Readonly<WrPillProps>, ref: Ref<HTMLElement> | undefined) => {
    const { text, color } = props;

    return (
        <StatusPill ref={ref} $color={color}>
            {text}
        </StatusPill>
    );
});
