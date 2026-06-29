import React, { useMemo } from 'react';
import type { CardDetailDto } from 'src/shared/model';
import { useCardDetailsStore } from 'src/shared/store/useCardDetailsStore';

import { WrT } from '~/shared/ui/AdmiralWrappers';
import { DetailsField } from '~/shared/ui/DetailsField';
import { formatDate } from '~/shared/utils/dateUtils';

import * as Styles from './CardDetailsHolderInfoCard.styles';

interface CardDetailsHolderInfoCardProps {
    data: CardDetailDto;
}

export const CardDetailsHolderInfoCard = ({ data }: CardDetailsHolderInfoCardProps): JSX.Element => {
    const [isInfoMasked] = useCardDetailsStore((state) => [state.isInfoMasked]);
    const pasports = useMemo(() => {
        return data.holder?.documents
            ?.filter((doc) => {
                if (doc.typeCode === '21' || doc.typeCode === '411') {
                    return doc;
                }
            })
            .sort((a, b) => {
                // Если expirationDate отсутствует, считаем его как минимальную дату
                const dateA = a.expirationDate ? new Date(a.expirationDate).getTime() : -Infinity;
                const dateB = b.expirationDate ? new Date(b.expirationDate).getTime() : -Infinity;

                // Сортируем по убыванию
                return dateB - dateA;
            });
    }, [data.holder?.documents]);

    return (
        <Styles.Container>
            <WrT font='Header/H6'>Данные держателя</WrT>
            <Styles.Row>
                <DetailsField
                    label='ФИО'
                    last_name={data.holder?.lastName}
                    first_name={data.holder?.firstName}
                    mid_name={data.holder?.middleName}
                    isMasked={isInfoMasked}
                    maskType='LAST_NAME'
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Card holder'
                    value={data.plastics && data.plastics.length > 0 ? data.plastics?.[0].embossingLane1 : undefined}
                    isMasked={isInfoMasked}
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Department'
                    value={data.plastics && data.plastics.length > 0 ? data.plastics?.[0].embossingLane3 : undefined}
                />
                <DetailsField
                    label='Company name'
                    value={data.plastics && data.plastics.length > 0 ? data.plastics?.[0].embossingLane2 : undefined}
                    isMasked={isInfoMasked}
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Дата рождения'
                    value={formatDate(data.holder?.birthDateTime, 'STD_NO_TIME')}
                    isMasked={isInfoMasked}
                    maskType='DATE'
                />
                <DetailsField label='Документ' value='Паспорт РФ' isMasked={isInfoMasked} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Серия паспорта'
                    value={pasports && pasports.length > 0 ? pasports?.[0].series : undefined}
                    isMasked={isInfoMasked}
                    maskType='PASSPORT_SERIES'
                />
                <DetailsField
                    label='Номер паспорта'
                    value={pasports && pasports.length > 0 ? pasports?.[0].number : undefined}
                    isMasked={isInfoMasked}
                    maskType='PASSPORT_NUMBER'
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Кем выдан'
                    // value={pasports && pasports.length > 0 ? pasports?.[0].issueName : undefined}
                    value='ОТДЕЛОМ ВНУТРЕННИХ ДЕЛ ДМИТРОВСКОГО УВД МОСКОВСКОЙ ОБЛАСТИ'
                    isMasked={isInfoMasked}
                    maskType='PASSPORT_ISSUE_NAME'
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Идентификатор держателя карты' value={data.holder?.holderId} />
            </Styles.Row>
        </Styles.Container>
    );
};
