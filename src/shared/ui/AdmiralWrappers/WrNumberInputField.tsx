import type { NumberInputFieldProps } from '@admiral-ds/react-ui';
import { NumberInputField } from '@admiral-ds/react-ui';
import type { Ref } from 'react';
import React from 'react';

export const WrNumberInputField = React.forwardRef(
    (props: Readonly<NumberInputFieldProps>, ref: Ref<HTMLInputElement> | undefined) => {
        return <NumberInputField ref={ref} {...props} />;
    }
);
