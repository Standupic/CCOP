import type { InputFieldProps } from '@admiral-ds/react-ui';
import { InputField } from '@admiral-ds/react-ui';
import type { Ref } from 'react';
import React from 'react';

export const WrInputField = React.forwardRef(
    (props: Readonly<InputFieldProps>, ref: Ref<HTMLInputElement> | undefined) => {
        return <InputField ref={ref} {...props} />;
    }
);
