import React from 'react';
import type { PlasticTypeEnum } from 'src/shared/model';

import { WrPill } from '~/shared/ui/AdmiralWrappers';

import * as Styles from './CardPill.styles';

const plasticTypeMapping: Record<PlasticTypeEnum, string> = {
    CARD: 'Пластик',
    STICKER: 'Стикер',
    VIRTUAL: 'Виртуальная',
};

const logisticStatusMapping: Record<string, string> = {
    '1': 'Сформирована логическая запись ',
    '5': 'В процессе производства',
    '10': 'Производство завершено успешно',
    '15': 'Производство завершено с ошибкой',
    '60': 'На хранении',
    '70': 'На временном хранении',
    '90': 'Уничтожен',
    '140': 'Утрачен на стадии контроля и сортировки',
    '150': 'Утрачен и блокирован',
    '160': 'В неопределенном состоянии',
    '240': 'В пути',
    '245': 'Принят в ТП в составе сумки',
    '250': 'Получен/принят в ТП',
    '255': 'Перемещается в другое ТП',
    '410': 'Передан в организацию',
    '415': 'Передан для выдачи доверенному лицу',
    '420': 'Передан для выдачи клиенту',
    '430': 'У клиента',
    '440': 'Возвращен в сейф ТП',
    '445': 'Возвращен в сейф менеджера',
    '450': 'Передан для уничтожения в ГО',
    '460': 'Уничтожен',
    '470': 'Отсутствует в упаковке',
    '480': 'Поврежден',
    '490': 'Ошибочно доставлен в ТП',
    '500': 'Потерян',
    '510': 'Готов к выдаче',
    // Старые статусы
    NEW: 'Новая',
    MANUFACTURING: 'На изготовлении',
    TRANSFERRING: 'Передана в службу доставки',
    DELIVERED: 'Доставлена в пункт выдачи',
    ISSUED: 'Выдана держателю',
    NOTRECIEVED: 'Невостребована',
    EXPIRED: 'Истек срок хранения',
};

interface CardPillProps {
    type: PlasticTypeEnum;
    logisticStatus?: string;
}

export const CardPill = ({ type, logisticStatus }: CardPillProps): JSX.Element => {
    return (
        <Styles.Container>
            {logisticStatus ? (
                <Styles.Container>
                    <WrPill
                        backgroundColor='Purple/Purple 60 Main'
                        fontColor='Purple/Purple 10'
                        text={plasticTypeMapping[type]}
                        flattenRightBorder
                    />
                    <WrPill
                        backgroundColor='Purple/Purple 20'
                        fontColor='Purple/Purple 60 Main'
                        text={
                            logisticStatus && logisticStatusMapping[logisticStatus.toUpperCase()]
                                ? logisticStatusMapping[logisticStatus]
                                : ' - '
                        }
                        flattenLeftBorder
                    />
                </Styles.Container>
            ) : (
                <WrPill
                    backgroundColor='Purple/Purple 60 Main'
                    fontColor='Purple/Purple 10'
                    text={plasticTypeMapping[type]}
                />
            )}
        </Styles.Container>
    );
};
