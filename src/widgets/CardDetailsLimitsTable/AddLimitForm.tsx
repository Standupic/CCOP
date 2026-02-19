import React from 'react';
import type { ControllerRenderProps, SubmitHandler } from 'react-hook-form';
import { Controller, useForm } from 'react-hook-form';
import { limitStatusesList } from 'src/shared/constants/enumLists';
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
                            selectOptions={limitStatusesList}
                            {...field}
                            multiple
                            //@ts-expect-error unknown-type-error
                            onChange={onMultiSelectChange(field)}
                        />
                    )}
                />
                <WrInputField name='sum' placeholder='Сумма лимита' />
                <WrInputField name='count' placeholder='Количество операций' />
                <WrInputField name='currency' placeholder='Валюта лимита' />
                <WrInputField name='periodType' placeholder='Период расчета лимита' />
                <WrInputField name='periodLen' placeholder='Продолжительность периода' />
                <WrInputField name='operationSelectionCode' placeholder='Тип лимита' />
                <WrT font='Header/H4'>Иные параметры и ограничения</WrT>
                <WrInputField name='operationSelection' placeholder='Тип операции' />
                <WrInputField name='operationSelection' placeholder='Тип терминала' />
                <WrInputField name='operationSelection' placeholder='Способ предъявления карты' />
                <WrInputField name='operationSelection' placeholder='Способ аутентификации' />
                <WrInputField name='operationSelection' placeholder='Разрешенный код MCC' />
                <WrInputField
                    name='operationSelection'
                    placeholder='Регион, в котором выполняется авторизация операции'
                />
                <WrInputField name='operationSelection' placeholder='Валюта транзакции' />
                <WrInputField name='limitTypeCode' placeholder='Код типа лимита для приоритезации' />
                <WrInputField
                    name='limitPriorityInType'
                    placeholder='Приоритетность лимита в рамках кода типа лимита'
                />
                <WrInputField name='reverseType' placeholder='Действия со счетчиками лимитов при возвратной операции' />
                <WrInputField name='comment' placeholder='Основание' />
            </WrModalContent>
            <WrModalButtonPanel>
                <WrButton type='submit'>Установить Лимит</WrButton>
            </WrModalButtonPanel>
        </form>
    );
};
