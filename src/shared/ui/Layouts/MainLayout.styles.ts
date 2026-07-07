import styled from 'styled-components';

import { getStand } from '~/shared/api/urls';

export const Container = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 32px;
`;

export const UpperHeader = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    ${() => (getStand() == 'dev' ? 'margin: 12px 24px;' : '')}
`;

export const Content = styled.div`
    width: 100%;
    height: 100%;
    background: ${(p) => p.theme.color['Special/Static White']};
    padding-top: 16px;
    padding-left: 24px;
    padding-right: 24px;
    padding-bottom: 24px;
    border-radius: 8px;
`;
