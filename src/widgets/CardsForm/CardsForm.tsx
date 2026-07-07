import { SystemSearchOutline } from '@admiral-ds/icons';
import type { InputFieldProps } from '@admiral-ds/react-ui';
import { Button } from '@admiral-ds/react-ui';
import React, { useEffect } from 'react';
import type { SubmitHandler, UseControllerProps } from 'react-hook-form';
import { useController, useForm } from 'react-hook-form';
import { useCardSearchStore } from 'src/shared/store/useCardSearchStore';
import { luhnCheck } from 'src/shared/utils/validationUtils';

import { useCardsSearch } from '~/shared/api/useCardsSearch';
import { WrInputField } from '~/shared/ui/AdmiralWrappers';

import * as Styles from './CardsForm.styles';

interface CardSearchInputs {
    cardNum: string;
}

const CardInputField = (props: InputFieldProps & UseControllerProps<CardSearchInputs>) => {
    const { field, fieldState } = useController(props);

    return (
        <WrInputField
            width='320px'
            {...field}
            {...props}
            status={fieldState.isTouched && fieldState.error ? 'error' : undefined}
            extraText={fieldState.isTouched && fieldState.error ? fieldState.error.message : undefined}
        />
    );
};

export function CardsForm(): JSX.Element {
    const { handleSubmit, control, setValue, getValues } = useForm<CardSearchInputs>({
        defaultValues: { cardNum: '' },
        mode: 'onChange',
    });

    const setCardNum = useCardSearchStore((state) => state.setCardNum);
    const { data, isFetching } = useCardsSearch();

    const onSubmit: SubmitHandler<CardSearchInputs> = (data) => {
        setCardNum(data.cardNum);
    };

    /**
     * Эффект необходим для скрытия не шифрованного номера карты
     * путем установки значения поля 'cardNum' на основе данных из пропса 'data'.
     * Если значение 'cardNum' не является числом и пропс 'data' содержит элементы,
     * то устанавливает значение 'cardNum' равным dpan первого элемента массива items.
     *
     * @param {Object} data - Объект с данными, содержащий массив items.
     * @param {Function} getValues - Функция для получения значений полей формы.
     * @param {Function} setValue - Функция для установки значения поля формы.
     */
    useEffect(() => {
        if (/^\d+$/.test(getValues('cardNum')) && data && data.itemsList.length > 0 && data.itemsList[0].dpan) {
            setValue('cardNum', data.itemsList[0].dpan);
        }
    }, [data, getValues, setValue]);

    return (
        <Styles.Container>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Styles.FormContent>
                    <CardInputField
                        disabled={isFetching}
                        style={{ width: 320 }}
                        dimension='s'
                        label='Номер карты / Dpan'
                        required
                        name='cardNum'
                        control={control}
                        maxLength={16}
                        rules={{
                            required: { value: true, message: 'Поле обязательное' },
                            minLength: { value: 16, message: 'Номер карты - 16 символов' },
                            validate: {
                                luhnAlgo: (val) => {
                                    if (/^\d+$/.test(val)) {
                                        return luhnCheck(val) || 'Некорректный номер карты';
                                    }
                                    return true;
                                },
                            },
                        }}
                    />
                    <Button
                        style={{ marginTop: '24px' }}
                        dimension='s'
                        type='submit'
                        iconStart={<SystemSearchOutline />}
                        displayAsSquare
                        disabled={isFetching}
                    />
                </Styles.FormContent>
            </form>
        </Styles.Container>
    );
}
