import compose from 'compose-function';

import { withContext } from './withContext';
import { withNotifications } from './withNotifications';
import { withQuery } from './withQuery';
import { withStrictMode } from './withStrictMode';
import { withTheme } from './withTheme';
import { withVirtualizedStyles } from './withVirtualizedStyles';

export const withProviders = compose(
    withStrictMode,
    withTheme,
    withVirtualizedStyles,
    withNotifications,
    withQuery,
    withContext
);
