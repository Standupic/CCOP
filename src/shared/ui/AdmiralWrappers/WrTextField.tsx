import type { TextFieldProps } from '@admiral-ds/react-ui';
import { TextField } from '@admiral-ds/react-ui';
import React from 'react';

export const WrTextField = (props: Readonly<TextFieldProps>): JSX.Element => {
    return <TextField {...props} />;
};
