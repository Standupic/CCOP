import type { ButtonProps } from '@admiral-ds/react-ui';
import { Button } from '@admiral-ds/react-ui';
import type { Ref } from 'react';
import React from 'react';

export const WrButton = React.forwardRef((props: Readonly<ButtonProps>, ref: Ref<HTMLButtonElement> | undefined) => {
    return <Button ref={ref} {...props} />;
});
