import type { TextFieldProps } from '@admiral-ds/react-ui';
import { TextField } from '@admiral-ds/react-ui';
import type { Ref } from 'react';
import React from 'react';

export const WrTextField = React.forwardRef(
    (props: Readonly<TextFieldProps>, ref: Ref<HTMLTextAreaElement> | undefined): JSX.Element => {
        return <TextField ref={ref} {...props} />;
    }
);
