import type { PaginationOneProps } from '@admiral-ds/react-ui';
import { PaginationOne } from '@admiral-ds/react-ui';
import React from 'react';

export const WrPaginationOne = (props: Readonly<PaginationOneProps>): JSX.Element => {
    return <PaginationOne {...props} />;
};
