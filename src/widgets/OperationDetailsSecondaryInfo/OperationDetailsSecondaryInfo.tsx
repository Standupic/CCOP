import React from 'react';
import { useParams } from 'react-router-dom';

import { useGetOperationById } from '~/shared/api/useGetOperationById';
import { WrT } from '~/shared/ui/AdmiralWrappers';
import { DetailsField } from '~/shared/ui/DetailsField';

import * as Styles from './OperationDetailsSecondaryInfo.styles';

export const OperationDetailsSecondaryInfo = (): JSX.Element => {
    const { operationId } = useParams();
    const { data } = useGetOperationById(operationId);
    return (
        <Styles.Container>
            <Styles.Row>
                <DetailsField label='Страна эквайера' value={data?.terminal?.acquirerCountry} />
                <DetailsField label='Платежная система' value={data?.paymentSystem} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Member ID эквайера' value={undefined} />
                <DetailsField label='Город ТСП' value={undefined} />
                <DetailsField label='Адрес ТСП' value={undefined} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Название мерчанта' value={data?.terminal?.merchantName} />
                <DetailsField label='Мерчант ID' value={undefined} />
                <DetailsField label='Терминал ID' value={data?.terminal?.name} />
                <DetailsField label='MCC' value={data?.terminal?.mcc?.toString()} />
            </Styles.Row>
            <WrT font='Header/H6'>Условия проведения</WrT>
            <Styles.Row>
                <DetailsField label='Способ считывания карты' value={data?.cardEntryMode} />
            </Styles.Row>
            <WrT font='Header/H6'>Способ аутентификации владельца</WrT>
            <Styles.Row>
                <DetailsField
                    label='Присутствие владельца'
                    value={data?.customerChecks?.isCustomerPresent ? 'Да' : 'Нет'}
                />
                <DetailsField label='Подпись проверена' value={data?.customerChecks?.isSignChecked ? 'Да' : 'Нет'} />
                <DetailsField
                    label='Карта проверена по технологии 3D Secure'
                    value={data?.customerChecks?.isTdsChecked ? 'Да' : 'Нет'}
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Вид токена' value={data?.tokenKind} />
            </Styles.Row>
        </Styles.Container>
    );
};
