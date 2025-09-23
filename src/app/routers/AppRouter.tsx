import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import type { FC } from 'react';
import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ROUTES } from 'src/shared/constants/routes';

import { AdministrationOfCardTransactionsPage } from '~/pages/AdministrationOfCardTransactionsPage';
import { CardDetailsPage } from '~/pages/CardDetailsPage';
import { HomePage } from '~/pages/HomePage';
import { LimitDetailsPage } from '~/pages/LimitDetailsPage';
import { OperationDetailsPage } from '~/pages/OperationDetailsPage';

// В данном случае показан пример использования baseURL СУБО, в которое будут встраиваться через библиотеку @vtb-ermo/contracts

export const AppRouter: FC<ErmoFederatedMenuHandlerProps> = ({ baseURL, ...props }) => {
    return (
        <BrowserRouter basename={baseURL}>
            <Routes>
                <Route path={ROUTES.HOME} element={<HomePage {...props} />}></Route>
                <Route
                    path={ROUTES.ADMINISTRATION_OF_CARD_TRANSACTIONS}
                    element={<AdministrationOfCardTransactionsPage {...props} />}
                ></Route>
                <Route path={ROUTES.CARD_DETAILS} element={<CardDetailsPage />}></Route>
                <Route path={ROUTES.LIMIT_DETAILS} element={<LimitDetailsPage />}></Route>
                <Route path={ROUTES.OPERATION_DETAILS} element={<OperationDetailsPage />} />
                <Route path='*' element={<div>404</div>}></Route>
            </Routes>
        </BrowserRouter>
    );
};
