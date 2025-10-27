import type { TextFieldProps } from '@admiral-ds/react-ui';
import { TextField } from '@admiral-ds/react-ui';
import React from 'react';

export const WrTextField = React.forwardRef((props: Readonly<TextFieldProps>) => {
    return <TextField {...props} />;
});
