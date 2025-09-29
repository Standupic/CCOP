import type { FC } from 'react';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from 'src/shared/constants/routes';

import { WrButton } from '~/shared/ui/AdmiralWrappers';

import * as Style from './ModuleSelectPage.styles';

export const ModuleSelectPage: FC = () => {
    const navigate = useNavigate();
    return (
        <Style.Box>
            <div>Выбор приложения</div>
            <Style.ButtonsContainer>
                <WrButton onClick={() => navigate(ROUTES.HOME)} appearance='secondary'>
                    Администрирование карточных операций ЮЛ
                </WrButton>
            </Style.ButtonsContainer>
        </Style.Box>
    );
};
