import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding-left: 16px;
    padding-right: 16px;
    padding-bottom: 24px;
    padding-top: 24px;
    background: ${(p) => p.theme.color['Neutral/Neutral 05']};
`;

export const Row = styled.div`
    display: flex;
    flex-direction: row;
    gap: 24px;
`;
