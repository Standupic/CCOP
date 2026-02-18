import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import type { FC } from 'react';
import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ROUTES } from 'src/shared/constants/routes';

import { CardDetailsLimits } from '~/features/CardDetailsLimits';
import { CardDetailsMainInfoUI } from '~/features/CardDetailsMainInfoUI';
import { CardDetailsOperationsUI } from '~/features/CardDetailsOperationsUI';
import { CardsSearchUI } from '~/features/CardsSearchUI';
import { OperationsSearchUI } from '~/features/OperationsSearchUI';
import { CardDetailsOperationDetailsPage } from '~/pages/CardDetailsOperationDetailsPage';
import { CardDetailsPage } from '~/pages/CardDetailsPage';
import { HomePage } from '~/pages/HomePage';
import { LimitDetailsPage } from '~/pages/LimitDetailsPage';
import { OperationDetailsPage } from '~/pages/OperationDetailsPage';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { MainLayout } from '~/shared/ui/Layouts/MainLayout';

// В данном случае показан пример использования baseURL СУБО, в которое будут встраиваться через библиотеку @vtb-ermo/contracts

export const AppRouter: FC<ErmoFederatedMenuHandlerProps> = ({ ...props }) => {
    return (
        <>
            <BrowserRouter basename={props.baseURL} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
                <Routes>
                    <Route
                        path={ROUTES.ROOT}
                        element={
                            <MainLayout {...props}>
                                <HomePage />
                            </MainLayout>
                        }
                    >
                        <Route path={ROUTES.ROOT} element={<CardsSearchUI />} />
                        <Route path={ROUTES.OPERATIONS} element={<OperationsSearchUI />} />
                    </Route>
                    <Route
                        path={ROUTES.CARD_DETAILS}
                        element={
                            <MainLayout {...props}>
                                <CardDetailsPage />
                            </MainLayout>
                        }
                    >
                        <Route path={ROUTES.CARD_DETAILS} element={<CardDetailsMainInfoUI />} />
                        <Route path={ROUTES.CARD_DETAILS_LIMITS} element={<CardDetailsLimits />} />
                        <Route path={ROUTES.CARD_DETAILS_OPEARATIONS} element={<CardDetailsOperationsUI />} />
                    </Route>
                    <Route
                        path={ROUTES.CARD_DETAILS_LIMITS_DETAILS}
                        element={
                            <MainLayout {...props}>
                                <LimitDetailsPage />
                            </MainLayout>
                        }
                    ></Route>
                    <Route
                        path={ROUTES.CARD_DETAILS_OPEARATIONS_DETAILS}
                        element={
                            <MainLayout {...props}>
                                <CardDetailsOperationDetailsPage />
                            </MainLayout>
                        }
                    />
                    <Route
                        path={ROUTES.OPERATION_DETAILS}
                        element={
                            <MainLayout {...props}>
                                <OperationDetailsPage />
                            </MainLayout>
                        }
                    />
                    <Route
                        path='*'
                        element={
                            <MainLayout {...props}>
                                <ErrorScreen errorMessage='Страница не найдена' />
                            </MainLayout>
                        }
                    ></Route>
                </Routes>
            </BrowserRouter>
        </>
    );
};
