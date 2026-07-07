import { CardStatusEnum, LimitLevelEnum, LimitPeriodTypeEnum, LimitReverseTypeEnum, LimitStatusEnum } from '../model';
import {
    AUTHENTICATION_MODE_MAPPING,
    CARD_ENTRY_MODE_MAPPING,
    CARD_STATUS_MAPPING,
    LIMIT_SOURCE_MAPPING,
    LIMIT_TYPE_CODE_MAPPING,
    OPERATION_SELECTION_CODE_MAPPING,
    TERMINAL_TYPE_MAPPING,
} from './uiMappings';

function arraySort(arr: string[]): string[] {
    return arr.sort((a, b) => a.localeCompare(b, 'ru', { sensitivity: 'base' }));
}

export const limitStatusesList = arraySort(Object.values(LimitStatusEnum));
export const limitPeriodList = arraySort(Object.values(LimitPeriodTypeEnum));
export const limitLevelList = arraySort(Object.values(LimitLevelEnum));
export const limitSourcelList = arraySort(Object.keys(LIMIT_SOURCE_MAPPING));
export const operationSelectionCodeList = arraySort(Object.keys(OPERATION_SELECTION_CODE_MAPPING));
export const limitTypeList = operationSelectionCodeList;
export const limitReverseTypeList = arraySort(Object.values(LimitReverseTypeEnum));
export const terminalTypeList = arraySort(Object.keys(TERMINAL_TYPE_MAPPING));
export const cardEntryModeList = arraySort(Object.keys(CARD_ENTRY_MODE_MAPPING));
export const authenticationModeList = arraySort(Object.keys(AUTHENTICATION_MODE_MAPPING));
export const cardStatusList = arraySort(Object.values(CardStatusEnum));
export const cardStatusRusList = arraySort(
    Object.values(CARD_STATUS_MAPPING).filter((val) => val !== CARD_STATUS_MAPPING.NEW)
);
export const cardStatusRusListOnlyClosed = [CARD_STATUS_MAPPING.CLOSED];
export const limitTypeCodeList = arraySort(Object.keys(LIMIT_TYPE_CODE_MAPPING));
export const yesNoList = ['ДА', 'НЕТ'];
