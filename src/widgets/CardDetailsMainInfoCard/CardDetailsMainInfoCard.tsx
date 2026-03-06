import React from 'react';
import { ACCOUNT_STATUS_MAPPING, CARD_PRODUCT_MAPPING } from 'src/shared/constants/uiMappings';
import type { CardDetailDto } from 'src/shared/model';

import { WrT } from '~/shared/ui/AdmiralWrappers';
import { DetailsField } from '~/shared/ui/DetailsField';
import { formatDate } from '~/shared/utils/dateUtils';

import * as Styles from './CardDetailsMainInfoCard.styles';

interface CardDetailsMainInfoCardProps {
    data: CardDetailDto;
}

export const CardDetailsMainInfoCard = ({ data }: CardDetailsMainInfoCardProps): JSX.Element => {
    return (
        <Styles.Container>
            <Styles.Row>
                <DetailsField label='Основание последней смены статуса' value={data.comment} />
                <DetailsField label='Дата и время смены статуса' value={undefined} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Наименование продукта' value={CARD_PRODUCT_MAPPING[data.productCode]} />
                <DetailsField label='Платежная система' value={data.paymentSystem} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Срок действия' value={data.expiryDate} />
                <DetailsField label='Дата открытия' value={formatDate(data.openingDate, 'STD_NO_TIME')} />
                <DetailsField label='Дата закрытия' value={formatDate(data.closingDate, 'STD_NO_TIME')} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Номер счета'
                    value={
                        data.productInstance?.accounts && data.productInstance?.accounts.length > 0
                            ? data.productInstance?.accounts?.[0].accountNumber
                            : undefined
                    }
                />
                <DetailsField
                    label='Статус счета'
                    value={
                        data.productInstance?.accounts && data.productInstance?.accounts.length > 0
                            ? ACCOUNT_STATUS_MAPPING[data.productInstance?.accounts?.[0].accountStatus as string]
                            : undefined
                    }
                />
                <DetailsField
                    label='Валюта карты'
                    value={
                        data.productInstance?.accounts && data.productInstance?.accounts.length > 0
                            ? data.productInstance?.accounts?.[0].isoCurrencyCode
                            : undefined
                    }
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Идентификатор клиента' value={data.client?.clientId} />
                <DetailsField label='Точка обслуживания' value={data.officeService?.fullName} />
                <DetailsField
                    icon={data.phone3DS ? 'check' : undefined}
                    label='Подключение 3DS'
                    value={data.phone3DS}
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Точка доставки пластика'
                    value={
                        data.plastics && data.plastics.length > 0
                            ? data.plastics?.[0].officeDelivery?.fullName
                            : undefined
                    }
                />
                <DetailsField
                    label='Номер договора'
                    value={
                        data.productInstance?.accounts && data.productInstance?.accounts.length > 0
                            ? data.productInstance?.accounts?.[0].contractNumber
                            : undefined
                    }
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Глобальная бизнес-линия' value={data.gbl} />
                <DetailsField label='Код карточного продукта' value={data.productCode} />
                <DetailsField label='Карточный контракт' value={data.groupCode} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Способ активации карты' value={data.activationType} />
            </Styles.Row>
            <WrT font='Header/H6'>Данные юридического лица</WrT>
            <Styles.Row>
                <DetailsField label='Наименование ЮЛ' value={data.client?.fullName} />
                <DetailsField label='ИНН' value={data.client?.tin} />
            </Styles.Row>
        </Styles.Container>
    );
};
