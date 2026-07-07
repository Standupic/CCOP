import { typography } from '@admiral-ds/react-ui';
import styled from 'styled-components';

export const Box = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    ${typography['Body/Body 1 Long']};
    gap: 24px;
`;

export const ButtonsContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
`;

export const RightButtonsSection = styled.div`
    display: flex;
    gap: 8px;
`;

export const CardNumberWithBadges = styled.div``;

export const Tabs = styled.div`
    width: 100%;
`;

export const MainInfo = styled.div`
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
`;
