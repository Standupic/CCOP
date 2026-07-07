import type { DateFieldProps } from '@admiral-ds/react-ui';
import { DateField } from '@admiral-ds/react-ui';
import type { Ref } from 'react';
import React from 'react';

export const WrDateField = React.forwardRef(
    (props: Readonly<DateFieldProps>, ref: Ref<HTMLInputElement> | undefined) => {
        return <DateField ref={ref} {...props} />;
    }
);
