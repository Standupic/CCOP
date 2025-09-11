import { SystemSearchOutline } from '@admiral-ds/icons';
import { Button, FieldSet, Flex, RadioButton } from '@admiral-ds/react-ui';
import React, { useState } from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';

import { WrInputField } from '~/shared/ui/AdmiralWrappers';

interface Inputs {
    cardNum: string;
}

const values = [0, 1];

export function CardsForm(): JSX.Element {
    const [selected, setSelected] = useState(values[0]);
    const { register, handleSubmit } = useForm<Inputs>();

    // eslint-disable-next-line no-console
    const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data);

    return (
        <Flex.Container rowGap={28}>
            <Flex.Row>
                <FieldSet flexDirection='row'>
                    <RadioButton
                        value={values[0]}
                        name='test6'
                        checked={selected === values[0]}
                        onChange={() => setSelected(values[0])}
                    >
                        Номер Карты
                    </RadioButton>
                    <RadioButton
                        value={values[1]}
                        name='test6'
                        checked={selected === values[1]}
                        onChange={() => setSelected(values[1])}
                    >
                        DPAN
                    </RadioButton>
                </FieldSet>
            </Flex.Row>
            <Flex.Row>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Flex.Container rowGap={6}>
                        <Flex.Row rowGap={6} columnGap={6}>
                            <WrInputField
                                data-container-id='id1'
                                label='Номер карты'
                                required
                                {...register('cardNum')}
                            />
                            <Button
                                style={{ marginTop: 'auto' }}
                                dimension='m'
                                type='submit'
                                iconStart={<SystemSearchOutline />}
                                displayAsSquare
                            />
                        </Flex.Row>
                    </Flex.Container>
                </form>
            </Flex.Row>
        </Flex.Container>
    );
}
