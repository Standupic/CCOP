import styled, { css } from 'styled-components';

import { WrPill } from '~/shared/ui/AdmiralWrappers';

export const Container = styled.div`
    display: flex;
`;

export const TypePillBorder = css`
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
`;

export const StatusPillBorder = css`
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
`;

export const StyledPill = styled(WrPill)`
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
`;
