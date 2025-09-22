import compose from 'compose-function';

import { withNotifications } from './withNotifications';
import { withStrictMode } from './withStrictMode';
import { withTheme } from './withTheme';
import { withVirtualizedStyles } from './withVirtualizedStyles';

export const withProviders = compose(withStrictMode, withTheme, withVirtualizedStyles, withNotifications);
