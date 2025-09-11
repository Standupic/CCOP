import React from 'react';

import { WrT } from '~/shared/ui/AdmiralWrappers';
import { DetailsField } from '~/shared/ui/DetailsField';

import * as Styles from './OperationDetailsSecondaryInfo.styles';

export const OperationDetailsSecondaryInfo = (): JSX.Element => {
    return (
        <Styles.Container>
            <Styles.Row>
                <DetailsField label='Страна эквайера' value='Российская Федерация' />
                <DetailsField label='Платежная система' value='MasterCard' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Название мерчанта' value='[name]' />
                <DetailsField label='Мерчант ID' value='[id]' />
                <DetailsField label='Терминал ID' value='[id]' />
                <DetailsField label='MCC' value='[number]' />
            </Styles.Row>
            <WrT font='Header/H6'>Условия проведения</WrT>
            <Styles.Row>
                <DetailsField label='Способ считывания карты' value='[способ]' />
                <DetailsField label='Способ аутентификации владельца' value='[способ]' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Присутствие владельца' value='Да' />
                <DetailsField label='Подпись проверена' value='Да' />
                <DetailsField label='3-D Secure' value='Да' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Вид токена' value='Веб-приложение' />
            </Styles.Row>
        </Styles.Container>
    );
};
