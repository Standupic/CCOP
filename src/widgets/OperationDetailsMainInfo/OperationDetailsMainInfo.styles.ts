import styled from 'styled-components';

export const OperationDetailsMainInfoContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;
`;

export const Row = styled.div`
    display: flex;
    flex-direction: row;
    gap: 24px;
`;

export const Header = styled.div`
    display: flex;
    flex-direction: row;
    gap: 16px;
    align-items: center;
    *[fill^='#'] {
        fill: ${(p) => p.theme.color['Primary/Primary 60 Main']};
    }
`;
