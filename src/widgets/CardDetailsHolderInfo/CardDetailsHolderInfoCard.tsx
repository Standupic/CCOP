import React from 'react';

import { WrT } from '~/shared/ui/AdmiralWrappers';
import { DetailsField } from '~/shared/ui/DetailsField';

import * as Styles from './CardDetailsHolderInfoCard.styles';

export const CardDetailsHolderInfoCard = (): JSX.Element => {
    return (
        <Styles.Container>
            <WrT font='Header/H6'>Данные держателя</WrT>
            <Styles.Row>
                <DetailsField label='ФИО' value='Константинопольский Константин Константинович' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Card holder' value='KONSTANTINOPOLSKIY KONSTANTIN' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Department' value='CIB' />
                <DetailsField label='Company name' value='VTB' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Дата рождения' value='25.08.1995' />
                <DetailsField label='Документ' value='Паспорт РФ' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Серия паспорта' value='[Серия]' />
                <DetailsField label='Номер паспорта' value='[Номер]' />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Кем выдан'
                    value='Отделом УФМС по г. Москве и даже если длиинное название то на 2-3 строку'
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Идентификатор держателя карты' value='[holderid]' />
            </Styles.Row>
        </Styles.Container>
    );
};
