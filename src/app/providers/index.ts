import compose from 'compose-function';

import { withNotifications } from './withNotifications';
// import { withDevAuthProvider } from './withDevAuthProvider';
import { withStrictMode } from './withStrictMode';
import { withTheme } from './withTheme';
import { withVirtualizedStyles } from './withVirtualizedStyles';

export const withProviders = compose(
    withStrictMode,
    withTheme,
    // withDevAuthProvider,
    withVirtualizedStyles,
    withNotifications
);
