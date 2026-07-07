import styled from 'styled-components';

import { WrT, WrTable } from '~/shared/ui/AdmiralWrappers';

export const ItemsNumberText = styled(WrT)`
    color: var(--admiral-color-Neutral_Neutral50, ${(p) => p.theme.color['Neutral/Neutral 50']});
    margin-right: auto;
`;

export const StyledTable = styled(WrTable)`
    margin-left: 0;
    margin-right: auto;
    width: 100%;
`;

export const Loader = styled.div`
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
`;
