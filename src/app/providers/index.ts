import compose from 'compose-function';

import { withContext } from './withContext';
import { withNotifications } from './withNotifications';
import { withQuery } from './withQuery';
import { withRoles } from './withRoles';
import { withStrictMode } from './withStrictMode';
import { withTasks } from './withTasks';
import { withTheme } from './withTheme';
import { withVirtualizedStyles } from './withVirtualizedStyles';

export const withProviders = compose(
    withStrictMode,
    withTheme,
    withVirtualizedStyles,
    withNotifications,
    withQuery,
    withContext,
    withRoles,
    withTasks
);
