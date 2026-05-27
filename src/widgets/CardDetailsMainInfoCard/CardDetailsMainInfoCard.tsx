import React from 'react';
import { ACCOUNT_STATUS_MAPPING, CARD_PRODUCT_MAPPING } from 'src/shared/constants/uiMappings';
import type { CardDetailDto } from 'src/shared/model';
import { useCardDetailsStore } from 'src/shared/store/useCardDetailsStore';

import { WrT } from '~/shared/ui/AdmiralWrappers';
import { DetailsField } from '~/shared/ui/DetailsField';
import { formatDate } from '~/shared/utils/dateUtils';

import * as Styles from './CardDetailsMainInfoCard.styles';

interface CardDetailsMainInfoCardProps {
    data: CardDetailDto;
}

export const CardDetailsMainInfoCard = ({ data }: CardDetailsMainInfoCardProps): JSX.Element => {
    const [isInfoMasked] = useCardDetailsStore((state) => [state.isInfoMasked]);
    return (
        <Styles.Container>
            <Styles.Row>
                <DetailsField label='Основание последней смены статуса' value={data.comment} isMasked={isInfoMasked} />
                <DetailsField label='Дата и время смены статуса' value={undefined} isMasked={isInfoMasked} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Наименование продукта'
                    value={CARD_PRODUCT_MAPPING[data.productCode]}
                    isMasked={isInfoMasked}
                />
                <DetailsField label='Платежная система' value={data.paymentSystem} isMasked={isInfoMasked} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Срок действия' value={data.expiryDate} isMasked={isInfoMasked} />
                <DetailsField
                    label='Дата открытия'
                    value={formatDate(data.openingDate, 'STD_NO_TIME')}
                    isMasked={isInfoMasked}
                />
                <DetailsField
                    label='Дата закрытия'
                    value={formatDate(data.closingDate, 'STD_NO_TIME')}
                    isMasked={isInfoMasked}
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Номер счета'
                    value={
                        data.productInstance?.accounts && data.productInstance?.accounts.length > 0
                            ? data.productInstance?.accounts?.[0].accountNumber
                            : undefined
                    }
                    isMasked={isInfoMasked}
                />
                <DetailsField
                    label='Статус счета'
                    value={
                        data.productInstance?.accounts && data.productInstance?.accounts.length > 0
                            ? ACCOUNT_STATUS_MAPPING[data.productInstance?.accounts?.[0].accountStatus as string]
                            : undefined
                    }
                    isMasked={isInfoMasked}
                />
                <DetailsField
                    label='Валюта карты'
                    value={
                        data.productInstance?.accounts && data.productInstance?.accounts.length > 0
                            ? data.productInstance?.accounts?.[0].isoCurrencyCode
                            : undefined
                    }
                    isMasked={isInfoMasked}
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Идентификатор клиента' value={data.client?.clientId} isMasked={isInfoMasked} />
                <DetailsField label='Точка обслуживания' value={data.officeService?.fullName} isMasked={isInfoMasked} />
                <DetailsField
                    icon={data.phone3DS && !isInfoMasked ? 'check' : undefined}
                    label='Подключение 3DS'
                    value={data.phone3DS}
                    isMasked={isInfoMasked}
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
                    isMasked={isInfoMasked}
                />
                <DetailsField
                    label='Номер договора'
                    value={
                        data.productInstance?.accounts && data.productInstance?.accounts.length > 0
                            ? data.productInstance?.accounts?.[0].contractNumber
                            : undefined
                    }
                    isMasked={isInfoMasked}
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Глобальная бизнес-линия' value={data.gbl} isMasked={isInfoMasked} />
                <DetailsField label='Код карточного продукта' value={data.productCode} isMasked={isInfoMasked} />
                <DetailsField label='Карточный контракт' value={data.groupCode} isMasked={isInfoMasked} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Способ активации карты' value={data.activationType} isMasked={isInfoMasked} />
            </Styles.Row>
            <WrT font='Header/H6'>Данные юридического лица</WrT>
            <Styles.Row>
                <DetailsField label='Наименование ЮЛ' value={data.client?.fullName} isMasked={isInfoMasked} />
                <DetailsField label='ИНН' value={data.client?.tin} isMasked={isInfoMasked} />
            </Styles.Row>
        </Styles.Container>
    );
};
