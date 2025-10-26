import type { PaginationOneProps } from '@admiral-ds/react-ui';
import { PaginationOne } from '@admiral-ds/react-ui';
import React from 'react';

export const WrPaginationOne = React.forwardRef((props: Readonly<PaginationOneProps>) => {
    return <PaginationOne {...props} />;
});
