import styled from 'styled-components';

import { WrSpinner, WrT, WrTable } from '~/shared/ui/AdmiralWrappers';

export const ItemsNumberText = styled(WrT)`
    color: var(--admiral-color-Neutral_Neutral50, ${(p) => p.theme.color['Neutral/Neutral 50']});
    margin-right: auto;
`;

export const StyledTable = styled(WrTable)`
    margin-left: 0;
    margin-right: auto;
`;

export const StyledSpinner = styled(WrSpinner)`
    align-self: center;
`;
