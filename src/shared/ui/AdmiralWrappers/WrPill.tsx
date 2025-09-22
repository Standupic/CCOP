import type { ColorName } from '@admiral-ds/react-ui';
import { Pill } from '@admiral-ds/react-ui';
import React from 'react';
import styled from 'styled-components';

import { withTheme } from '~/app/providers/withTheme';

type Icons = 'check';

const StatusPill = styled(withTheme(Pill))<{ $fontColor: ColorName; $backgroundColor: ColorName }>`
    color: ${(p) => p.theme.color[p.$fontColor]};
    background-color: ${(p) => p.theme.color[p.$backgroundColor]};
`;

interface WrPillProps {
    text: string;
    fontColor?: ColorName;
    backgroundColor?: ColorName;
    icon?: Icons;
}

export const WrPill = (props: WrPillProps): JSX.Element => {
    const { text, fontColor = 'Neutral/Neutral 90', backgroundColor = 'Neutral/Neutral 10' } = props;

    return (
        <StatusPill $fontColor={fontColor} $backgroundColor={backgroundColor}>
            {text}
        </StatusPill>
    );
};
