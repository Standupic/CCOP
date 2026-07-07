import React from 'react';
import type { LimitDetailDto } from 'src/shared/model';

import { WrT } from '~/shared/ui/AdmiralWrappers';
import { DetailsField } from '~/shared/ui/DetailsField';
import { formatDate } from '~/shared/utils/dateUtils';

import * as Styles from './LimitDetailsInfo.styles';

interface LimitDetailsInfoProps {
    data: LimitDetailDto;
}

export const LimitDetailsInfo = ({ data }: LimitDetailsInfoProps): JSX.Element => {
    return (
        <Styles.Container>
            <Styles.Row>
                <DetailsField label='Сумма лимита' value={data.sum} />
                <DetailsField label='Валюта лимита' value={data.currency} />
                <DetailsField label='Дата начала действия лимита' value={undefined} />
                <DetailsField label='Дата окончания действия лимита' value={undefined} />
                <DetailsField label='Дата последнего изменения лимита' value={formatDate(data.dateModify)} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Код группы лимитов' value={data.groupCode} />
                <DetailsField label='Период расчета лимита' value={data.periodType} />
                <DetailsField label='Продолжительность периода' value={data.periodLen} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Количество операций' value={data.count} />
                <DetailsField
                    label='Израсходованный остаток количества операций'
                    value={data.limitUtilization?.utilizationCount}
                />
                <DetailsField label='Израсходованная сумма лимита' value={data.limitUtilization?.utilizationSum} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Дата последнего изменения счетчика лимита'
                    value={formatDate(data.limitUtilization?.dateModify)}
                />
                <DetailsField label='Действия со счетчиками лимитов при возвратной операции' value={data.reverseType} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Основание изменения параметров' value={data.comment} />
            </Styles.Row>
            <WrT font='Header/H6'>Иные параметры и ограничения</WrT>
            <Styles.Row>
                <DetailsField label='Тип операции' value={data.operationSelection?.operationKind?.join(', ')} />
                <DetailsField label='Тип терминала' value={data.operationSelection?.terminalType?.join(', ')} />
                <DetailsField
                    label='Способ предъявления карты'
                    value={data.operationSelection?.cardEntryMode?.join(', ')}
                />
                <DetailsField
                    label='Способ аутентификации'
                    value={data.operationSelection?.authenticationMode?.join(', ')}
                />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Эквайер' value={data.operationSelection?.acquirer?.join(', ')} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField label='Разрешенный код MCC' value={data.operationSelection?.mcc?.join(', ')} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Регион, в котором выполняется авторизация операции'
                    value={data.operationSelection?.area?.join(', ')}
                />
                <DetailsField label='Валюта транзакции' value={data.operationSelection?.currency?.join(', ')} />
            </Styles.Row>
            <Styles.Row>
                <DetailsField
                    label='Приоритетность лимита в рамках кода типа лимита'
                    value={data.limitPriorityInType}
                />
                <DetailsField label='Код типа лимита для приоритезации' value={data.limitTypeCode} />
            </Styles.Row>
        </Styles.Container>
    );
};
