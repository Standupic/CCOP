import type { SpinnerProps } from '@admiral-ds/react-ui';
import { Spinner } from '@admiral-ds/react-ui';
import React from 'react';

export const WrSpinner: React.FC<SpinnerProps> = (props) => {
    return <Spinner {...props} />;
};
