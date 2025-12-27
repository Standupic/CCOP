import type { UseQueryResult } from '@tanstack/react-query';

import type { OperationSearchResult } from '../api/client';
import { useGetOperations } from '../api/useGetOperations';
import { useGetOperationsCardDetails } from '../api/useGetOperationsCardDetails';

type ScreenType = 'operations' | 'cardDetails';

export const useOperationsQuery = (screen: ScreenType): (() => UseQueryResult<OperationSearchResult>) => {
    if (screen === 'operations') return useGetOperations;
    return useGetOperationsCardDetails;
};
