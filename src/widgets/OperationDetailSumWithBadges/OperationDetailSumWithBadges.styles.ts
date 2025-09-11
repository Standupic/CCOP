import styled from 'styled-components';

export const Container = styled.div``;

export const Sum = styled.div`
    font: ${(p) => p.theme.typography['Header/H6']};
`;

export const DateAndTime = styled.div`
    font: ${(p) => p.theme.typography['Body/Body 2 Long']};
    color: ${(p) => p.theme.color['Neutral/Neutral 50']};
`;

export const Badges = styled.div`
    display: flex;
    gap: 4px;
`;
