import React from 'react';

import { WrT } from '~/shared/ui/AdmiralWrappers';
import { DetailsField } from '~/shared/ui/DetailsField';

import * as Styles from './LimitDetailsInfo.styles';

export const LimitDetailsInfo = (): JSX.Element => {
    return (
        <Styles.Container>
            <Styles.Row>
                <DetailsField label='Сумма лимита' value='10 000 000 руб.' />
                <DetailsField label='Валюта лимита' value='Российский рубль' />
                <DetailsField label='Дата начала действия лимита' value='01.01.2024' />
                <DetailsField label='Дата окончания действия лимита' value='Дата последнего изменения лимита' />
                <DetailsField label='Дата последнего изменения лимита' value='01.01.2027' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Код группы лиимтов' value='[code]' />
                <DetailsField label='Период расчета лимита' value='Месяц с 1 по последнее число' />
                <DetailsField label='Продолжительность периода' value='—' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Количество операций' value='300' />
                <DetailsField label='Израсходованный остаток количества операций' value='247' />
                <DetailsField label='Израсходованная сумма лимита' value='4 000 000 руб.' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Дата последнего изменения счетчика лимита' value='01.01.2025' />
                <DetailsField
                    label='Действия со счетчиками лимитов при возвратной операции'
                    value='Восстановление счетчиков не производится'
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Основание изменения параметров'
                    value='Комментарий который может написать сотрудник УСКО'
                />
            </Styles.Row>
            <WrT font='Header/H6'>Иные параметры и ограничения</WrT>
            <Styles.Row>
                <DetailsField label='Тип операции' value='Снятие средств с картыя' />
                <DetailsField label='Тип терминала' value='Банкомат' />
                <DetailsField label='Способ предъявления карты' value='ICC' />
                <DetailsField label='Способ аутентификации' value='Операция без 3DS' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Эквайер'
                    value='12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, '
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Разрешенный код MCC'
                    value='12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, 12444, 7272, 2727, '
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Регион, в котором выполняется авторизация операции'
                    value='[Наименование региона]'
                />
                <DetailsField label='Валюта транзакции' value='Российский рубль' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Приоритетность лимита в рамках кода типа лимита' value='[Приоритетность]' />
                <DetailsField label='Код типа лимита для приоритезации' value='[Код]' />
            </Styles.Row>
        </Styles.Container>
    );
};
