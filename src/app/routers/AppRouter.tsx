import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import type { FC } from 'react';
import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ROUTES } from 'src/shared/constants/routes';
import { useAppContext } from 'src/shared/hooks/useAppContext';

import { CardsSearchUI } from '~/features/CardsSearchUI';
import { OperationsSearchUI } from '~/features/OperationsSearchUI';
import { CardDetailsPage } from '~/pages/CardDetailsPage';
import { HomePage } from '~/pages/HomePage';
import { LimitDetailsPage } from '~/pages/LimitDetailsPage';
import { OperationDetailsPage } from '~/pages/OperationDetailsPage';
import { useRoles } from '~/shared/api/useRoles';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { MainLayout } from '~/shared/ui/Layouts/MainLayout';
import { LoadingScreen } from '~/shared/ui/LoadingScreen/LoadingScreen';

// В данном случае показан пример использования baseURL СУБО, в которое будут встраиваться через библиотеку @vtb-ermo/contracts

export const AppRouter: FC<ErmoFederatedMenuHandlerProps> = ({ ...props }) => {
    const { ermoActions } = useAppContext();

    const { isError, isLoading, error } = useRoles();

    useEffect(() => {
        ermoActions?.setProps(props);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (isLoading) {
        return <LoadingScreen />;
    }

    // eslint-disable-next-line no-constant-condition, sonarjs/no-redundant-boolean
    if (isError && false) {
        return <ErrorScreen errorMessage={`${error}\n\nПопробуйте обновить страницу.`} />;
    }

    return (
        <>
            <BrowserRouter basename={props.baseURL}>
                <Routes>
                    <Route
                        path={ROUTES.HOME}
                        element={
                            <MainLayout {...props}>
                                <HomePage />
                            </MainLayout>
                        }
                    >
                        <Route path={ROUTES.HOME} element={<CardsSearchUI />} />
                        <Route path={ROUTES.OPERATIONS} element={<OperationsSearchUI />} />s
                    </Route>
                    <Route
                        path={ROUTES.CARD_DETAILS}
                        element={
                            <MainLayout {...props}>
                                <CardDetailsPage />
                            </MainLayout>
                        }
                    ></Route>
                    <Route
                        path={ROUTES.LIMIT_DETAILS}
                        element={
                            <MainLayout {...props}>
                                <LimitDetailsPage />
                            </MainLayout>
                        }
                    ></Route>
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
                                <div>404</div>
                            </MainLayout>
                        }
                    ></Route>
                </Routes>
            </BrowserRouter>
        </>
    );
};
