import type { ErmoFederatedMenuHandlerProps } from '@vtb-ermo/contracts';
import type { FC } from 'react';

import { withProviders } from './providers';
import { AppRouter } from './routers';

export default withProviders(AppRouter) as FC<ErmoFederatedMenuHandlerProps>;

// Этот компонент будет выполняться в DEV режиме и предназначен для разработки
