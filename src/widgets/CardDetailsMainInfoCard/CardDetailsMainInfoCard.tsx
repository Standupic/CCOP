import React from 'react';

import { WrT } from '~/shared/ui/AdmiralWrappers';
import { DetailsField } from '~/shared/ui/DetailsField';

import * as Styles from './CardDetailsMainInfoCard.styles';

export const CardDetailsMainInfoCard = (): JSX.Element => {
    return (
        <Styles.Container>
            <Styles.Row>
                <DetailsField label='Наименование продукта' value='Именная универсальная бизнес карта / СМБ' />
                <DetailsField label='Платежная система' value='МИР' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Срок действия' value='01.01.2032' />
                <DetailsField label='Дата открытия' value='01.01.2025' />
                <DetailsField label='Дата закрытия' value='01.01.2032' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Номер счета' value='[accNumber]' />
                <DetailsField label='Валюта карты' value='Российский рубль' />
                <DetailsField label='Идентификатор клиента' value='[client id]' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Точка обслуживания' value='Точка доставки пластика' />
                <DetailsField label='Подключение 3DS' value='+79999999999' />
                <DetailsField label='Точка доставки пластика' value='Филиал ВТБ на Москвоской ул.' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Глобальная бизнес-линия' value='СМБ' />
                <DetailsField label='Код карточного продукта' value='[код]' />
                <DetailsField label='Карточный контракт' value='[контракт]' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Способ активации карты'
                    value='Активация про совершении операции с пин-кодом в банкомате или по запросу'
                />
            </Styles.Row>
            <WrT font='Header/H6'>Данные юридического лица</WrT>
            <Styles.Row>
                <DetailsField label='Наименование ЮЛ' value='ООО "Компания"' />
                <DetailsField label='ИНН' value='[код]' />
            </Styles.Row>
        </Styles.Container>
    );
};
