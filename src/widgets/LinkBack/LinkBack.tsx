import { SystemArrowLeftOutline } from '@admiral-ds/icons';
import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from 'src/shared/constants/routes';
import { useCardDetailsStore } from 'src/shared/store/useCardDetailsStore';
import { useOperationDetailsStore } from 'src/shared/store/useOperationDetailsStore';
import styled from 'styled-components';

interface LinkBackProps {
    text: string;
    href: string;
}

const Content = styled.div`
    display: flex;
    flex-direction: row;
    color: ${(p) => p.theme.color['Primary/Primary 60 Main']};
    gap: 10px;
    *[fill^='#'] {
        fill: ${(p) => p.theme.color['Primary/Primary 60 Main']};
    }
`;

export const LinkBack = ({ text, href }: LinkBackProps): JSX.Element => {
    const [setIsInfoMaskedOperationDetails] = useOperationDetailsStore((state) => [state.setIsInfoMasked]);
    const [setIsInfoMaskedCardDetails] = useCardDetailsStore((state) => [state.setIsInfoMasked]);
    return (
        <Link
            onClick={() => {
                if (href.includes(ROUTES.OPERATIONS)) {
                    setIsInfoMaskedOperationDetails(true);
                } else if (href === ROUTES.ROOT) {
                    setIsInfoMaskedCardDetails(true);
                }
            }}
            style={{ textDecoration: 'none' }}
            to={href}
        >
            <Content>
                <SystemArrowLeftOutline width={24} />
                {text}
            </Content>
        </Link>
    );
};
