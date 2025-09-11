import React from 'react';

import { WrT } from '~/shared/ui/AdmiralWrappers';
import { DetailsField } from '~/shared/ui/DetailsField';

import * as Styles from './OperationDetailsMainInfo.styles';

export const OperationDetailsMainInfo = (): JSX.Element => {
    return (
        <Styles.Container>
            <Styles.Row>
                <DetailsField label='Результат обработки' value='Approved' />
                <DetailsField label='Карта' value='FA 38EA' />
                <DetailsField label='ARN' value='[код]' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Назначение платежа' value='Описание длинное' />
            </Styles.Row>
            <WrT font='Header/H6'>Авторизация</WrT>
            <Styles.Row>
                <DetailsField label='Код авторизации' value='[код]' />
                <DetailsField label='RRN' value='[код]' />
                <DetailsField label='Внутренний идентификатор операции' value='[код]' />
            </Styles.Row>
            <WrT font='Header/H6'>Клиринг/сеттлмент</WrT>
            <Styles.Row>
                <DetailsField label='Номер файла клиринга' value='[код]' />
                <DetailsField label='Сумма в валюте сеттлемента' value='1 000 000 руб.' />
                <DetailsField label='Валюта сеттлемента' value='RUB' />
            </Styles.Row>
            <WrT font='Header/H6'>Reversal</WrT>
            <Styles.Row>
                <DetailsField label='Причина реверса' value='Timeout' />
                <DetailsField label='Основание ручной отмены' value='Текст' />
            </Styles.Row>
            <WrT font='Header/H6'>Проводка</WrT>
            <Styles.Row>
                <DetailsField label='Номер счета (ДТ)' value='[код]' />
                <DetailsField label='Номер счета (КТ)' value='[код]' />
            </Styles.Row>
            <WrT font='Header/H6'>Иные детали</WrT>
            <Styles.Row>
                <DetailsField label='Статус операции' value='New' />
                <DetailsField label='Статус фин. инструкции' value='New' />
                <DetailsField label='Статус отката транзакции' value='[статус]' />
            </Styles.Row>
        </Styles.Container>
    );
};
