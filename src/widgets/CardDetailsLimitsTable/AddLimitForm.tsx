import React from 'react';
import type { ControllerRenderProps, SubmitHandler } from 'react-hook-form';
import { Controller, useForm } from 'react-hook-form';
import {
    authenticationModeList,
    cardEntryModeList,
    limitLevelList,
    limitPeriodList,
    limitReverseTypeList,
    limitTypeList,
    operationSelectionCodeList,
    terminalTypeList,
} from 'src/shared/constants/enumLists';
import type { LimitDetailDto } from 'src/shared/model';

import { WrButton, WrInputField, WrModalButtonPanel, WrModalContent, WrSelect, WrT } from '~/shared/ui/AdmiralWrappers';

type AddLimitFormDto = Pick<
    LimitDetailDto,
    | 'sum'
    | 'count'
    | 'currency'
    | 'periodType'
    | 'periodLen'
    | 'operationSelectionCode'
    | 'operationSelection'
    | 'limitTypeCode'
    | 'limitPriorityInType'
    | 'reverseType'
    | 'comment'
> & {
    level?: string[];
};

export const AddLimitForm = (): JSX.Element => {
    const { control, handleSubmit } = useForm<AddLimitFormDto>({
        mode: 'onBlur',
    });

    const onSubmit: SubmitHandler<AddLimitFormDto> = (data) => {
        console.log(data);
    };

    const onMultiSelectChange = (field: ControllerRenderProps) => {
        return (e: React.ChangeEvent<HTMLSelectElement>) => {
            const newValues = Array.from(e.target.selectedOptions).map((option) => option.value);
            field.onChange(newValues);
        };
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <WrModalContent>
                <Controller
                    control={control}
                    name='level'
                    render={({ field }) => (
                        <WrSelect
                            dimension='s'
                            style={{ width: '100%' }}
                            title='Уровень применения лимита'
                            placeholder='Выберите значение'
                            selectOptions={limitLevelList}
                            {...field}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name='sum'
                    render={({ field }) => <WrInputField label='Сумма лимита' title='Сумма лимита' {...field} />}
                />
                <Controller
                    control={control}
                    name='count'
                    render={({ field }) => (
                        <WrInputField label='Количество операций' title='Количество операций' {...field} />
                    )}
                />
                <Controller
                    control={control}
                    name='currency'
                    render={({ field }) => <WrSelect title='Валюта лимита' selectOptions={[]} {...field} disabled />}
                />
                <Controller
                    control={control}
                    name='periodType'
                    render={({ field }) => (
                        <WrSelect title='Период расчета лимита' selectOptions={limitPeriodList} {...field} />
                    )}
                />
                <Controller
                    control={control}
                    name='periodLen'
                    render={({ field }) => (
                        <WrInputField label='Продолжительность периода' title='Продолжительность периода' {...field} />
                    )}
                />
                <Controller
                    control={control}
                    name='operationSelectionCode'
                    render={({ field }) => <WrSelect title='Тип лимита' selectOptions={limitTypeList} {...field} />}
                />

                <WrT font='Header/H4'>Иные параметры и ограничения</WrT>
                <Controller
                    control={control}
                    name='operationSelection.operationKind'
                    render={({ field }) => (
                        <WrSelect
                            title='Тип операции'
                            selectOptions={operationSelectionCodeList}
                            {...field}
                            multiple
                            //@ts-expect-error unknown-type-error
                            onChange={onMultiSelectChange(field)}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name='operationSelection.terminalType'
                    render={({ field }) => (
                        <WrSelect
                            title='Тип терминала'
                            selectOptions={terminalTypeList}
                            {...field}
                            multiple
                            //@ts-expect-error unknown-type-error
                            onChange={onMultiSelectChange(field)}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name='operationSelection.cardEntryMode'
                    render={({ field }) => (
                        <WrSelect
                            title='Способ предъявления карты'
                            selectOptions={cardEntryModeList}
                            {...field}
                            multiple
                            //@ts-expect-error unknown-type-error
                            onChange={onMultiSelectChange(field)}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name='operationSelection.authenticationMode'
                    render={({ field }) => (
                        <WrSelect
                            title='Способ аутентификации'
                            selectOptions={authenticationModeList}
                            {...field}
                            multiple
                            //@ts-expect-error unknown-type-error
                            onChange={onMultiSelectChange(field)}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name='operationSelection.mcc'
                    render={({ field }) => (
                        <WrSelect
                            title='Разрешенный код MCC'
                            selectOptions={[]}
                            {...field}
                            disabled
                            multiple
                            //@ts-expect-error unknown-type-error
                            onChange={onMultiSelectChange(field)}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name='operationSelection.area'
                    render={({ field }) => (
                        <WrSelect
                            title='Регион, в котором выполняется авторизация операции'
                            selectOptions={[]}
                            {...field}
                            disabled
                            multiple
                            //@ts-expect-error unknown-type-error
                            onChange={onMultiSelectChange(field)}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name='operationSelection.currency'
                    render={({ field }) => (
                        <WrSelect
                            title='Валюта транзакции'
                            selectOptions={[]}
                            {...field}
                            disabled
                            multiple
                            //@ts-expect-error unknown-type-error
                            onChange={onMultiSelectChange(field)}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name='limitTypeCode'
                    render={({ field }) => (
                        <WrSelect title='Код типа лимита для приоритезации' selectOptions={limitTypeList} {...field} />
                    )}
                />
                <Controller
                    control={control}
                    name='limitPriorityInType'
                    render={({ field }) => (
                        //@ts-expect-error unknown-type-error
                        <WrSelect
                            title='Приоритетность лимита в рамках кода типа лимита'
                            selectOptions={[]}
                            {...field}
                            disabled
                        />
                    )}
                />
                <Controller
                    control={control}
                    name='reverseType'
                    render={({ field }) => (
                        <WrSelect
                            title='Действия со счетчиками лимитов при возвратной операции'
                            selectOptions={limitReverseTypeList}
                            {...field}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name='comment'
                    render={({ field }) => <WrInputField label='Основание' title='Основание' {...field} />}
                />
            </WrModalContent>
            <WrModalButtonPanel>
                <WrButton type='submit'>Установить Лимит</WrButton>
            </WrModalButtonPanel>
        </form>
    );
};
