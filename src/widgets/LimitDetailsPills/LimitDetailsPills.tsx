import React from 'react';
import { LIMIT_STATUS_MAPPING, OPERATION_SELECTION_CODE_MAPPING } from 'src/shared/constants/uiMappings';
import type { LimitDetailDto } from 'src/shared/model';

import { WrPill, WrT } from '~/shared/ui/AdmiralWrappers';

import * as Styles from './LimitDetailsPills.styles';

interface LimitDetailsPillsProps {
    data: LimitDetailDto;
}

export const LimitDetailsPills = ({ data }: LimitDetailsPillsProps): JSX.Element => {
    const type = data.operationSelectionCode
        ? OPERATION_SELECTION_CODE_MAPPING[data.operationSelectionCode]
        : undefined;
    const type_default = data.operationSelectionCode ?? 'Неизвестный тип лимита';
    const status = LIMIT_STATUS_MAPPING[data.status] ?? data.status;
    const source = data.sourceInfo === 'default' ? 'Общебанковский' : 'Индивидуальный';
    const level = '';
    return (
        <Styles.Container>
            <Styles.LimitName>
                <WrT font='Header/H6'>{type ?? type_default}</WrT>
            </Styles.LimitName>
            <Styles.LimitPills>
                {status ? (
                    <WrPill backgroundColor='Primary/Primary 60 Main' fontColor='Special/Static White' text={status} />
                ) : null}
                {source ? (
                    <WrPill backgroundColor='Primary/Primary 20' fontColor='Primary/Primary 60 Main' text={source} />
                ) : null}
                {level ? <WrPill text={level} /> : null}
            </Styles.LimitPills>
        </Styles.Container>
    );
};
