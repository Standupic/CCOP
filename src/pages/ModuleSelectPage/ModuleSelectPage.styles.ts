import { typography } from '@admiral-ds/react-ui';
import styled from 'styled-components';

export const Box = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    ${typography['Body/Body 1 Long']};
    gap: 14px;
    margin-top: 10%;
`;

export const ButtonsContainer = styled.div`
    width: 100%;
    display: flex;
    align-items: start;
    padding: 16px;
    gap: 8px;
`;
