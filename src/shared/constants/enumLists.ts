import { CardStatusEnum, LimitLevelEnum, LimitPeriodTypeEnum, LimitReverseTypeEnum, LimitStatusEnum } from '../model';
import { LimitSourceEnum } from './tempEnums';
import {
    AUTHENTICATION_MODE_MAPPING,
    CARD_ENTRY_MODE_MAPPING,
    CARD_STATUS_MAPPING,
    LIMIT_TYPE_CODE_MAPPING,
    OPERATION_SELECTION_CODE_MAPPING,
    TERMINAL_TYPE_MAPPING,
} from './uiMappings';

export const limitStatusesList = Object.values(LimitStatusEnum);
export const limitPeriodList = Object.values(LimitPeriodTypeEnum);
export const limitLevelList = Object.values(LimitLevelEnum);
export const limitSourcelList = Object.values(LimitSourceEnum);
export const operationSelectionCodeList = Object.keys(OPERATION_SELECTION_CODE_MAPPING);
export const limitTypeList = operationSelectionCodeList;
export const limitReverseTypeList = Object.values(LimitReverseTypeEnum);
export const terminalTypeList = Object.keys(TERMINAL_TYPE_MAPPING);
export const cardEntryModeList = Object.keys(CARD_ENTRY_MODE_MAPPING);
export const authenticationModeList = Object.keys(AUTHENTICATION_MODE_MAPPING);
export const cardStatusList = Object.values(CardStatusEnum);
export const cardStatusRusList = Object.values(CARD_STATUS_MAPPING).filter((val) => val !== CARD_STATUS_MAPPING.NEW);
export const cardStatusRusListOnlyClosed = [CARD_STATUS_MAPPING.CLOSED];
export const limitTypeCodeList = Object.keys(LIMIT_TYPE_CODE_MAPPING);
export const yesNoList = ['ДА', 'НЕТ'];
