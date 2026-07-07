import type { ColorName } from '@admiral-ds/react-ui';
import { Pill } from '@admiral-ds/react-ui';
import React from 'react';
import styled from 'styled-components';

import { withTheme } from '~/app/providers/withTheme';

interface StatusPillProps {
    fontColor: ColorName;
    backgroundColor: ColorName;
    flattenRightBorder?: boolean;
    flattenLeftBorder?: boolean;
}

const StatusPill = styled(withTheme(Pill))<StatusPillProps>`
    color: ${(p) => p.theme.color[p.fontColor]};
    background-color: ${(p) => p.theme.color[p.backgroundColor]};
    ${(props) =>
        props.flattenRightBorder
            ? `
            border-top-right-radius: 0;
            border-bottom-right-radius: 0;
                `
            : ``};
    ${(props) =>
        props.flattenLeftBorder
            ? `
            border-top-left-radius: 0;
            border-bottom-left-radius: 0;
                        `
            : ``};
`;

interface WrPillProps extends Partial<StatusPillProps> {
    text: string;
}

export const WrPill = (props: WrPillProps): JSX.Element => {
    const {
        text,
        fontColor = 'Neutral/Neutral 90',
        backgroundColor = 'Neutral/Neutral 10',
        flattenLeftBorder,
        flattenRightBorder,
    } = props;

    return (
        <StatusPill
            fontColor={fontColor}
            backgroundColor={backgroundColor}
            flattenLeftBorder={flattenLeftBorder}
            flattenRightBorder={flattenRightBorder}
        >
            {text}
        </StatusPill>
    );
};
