import React from 'react';
import { LimitSourceEnum } from 'src/shared/constants/tempEnums';
import { LIMIT_STATUS_MAPPING, OPERATION_SELECTION_CODE_MAPPING } from 'src/shared/constants/uiMappings';
import type { LimitDetailDto } from 'src/shared/model';

import { WrPill, WrT } from '~/shared/ui/AdmiralWrappers';

import * as Styles from './LimitDetailsPills.styles';

interface LimitDetailsPillsProps {
    data: LimitDetailDto;
}

export const LimitDetailsPills = ({ data }: LimitDetailsPillsProps): JSX.Element => {
    const type = data.limitTypeCode ? OPERATION_SELECTION_CODE_MAPPING[data.limitTypeCode] : undefined;
    const type_default = 'Неизвестный тип лимита';
    const status = LIMIT_STATUS_MAPPING[data.status];
    const source = data.sourceInfo === 'default' ? LimitSourceEnum.default : LimitSourceEnum.not_default;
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
