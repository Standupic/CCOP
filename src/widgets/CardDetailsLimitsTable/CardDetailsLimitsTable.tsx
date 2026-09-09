import React, { useCallback, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useTableSorting } from 'src/shared/hooks/useTableSorting';
import { useCardDetailsLimitsStore } from 'src/shared/store/useCardDetailsLimitsStore';

import { useGetCardDetails } from '~/shared/api/useGetCardDetails';
import { useGetLimits } from '~/shared/api/useGetLimits';
import { WrButton, WrDrawer, WrPaginationOne, WrTable } from '~/shared/ui/AdmiralWrappers';
import { ErrorScreen } from '~/shared/ui/ErrorScreen';
import { LoadingScreen } from '~/shared/ui/LoadingScreen/LoadingScreen';

import { LimitlModal } from '../LimitModal';
import * as Styles from './CardDetailsLimitsTable.styles';
import { columnList, FiltersDrawerContent } from './components';

export const CardDetailsLimitsTable: React.FC = () => {
    const [filterOpened, setFilterOpened] = React.useState(false);

    const [searchParams, setSearchParams] = useSearchParams();

    const { cardId } = useParams();

    const { data: cardData } = useGetCardDetails({ cardId });

    const isDisabled = useMemo(() => {
        return cardData?.status !== 'ACTIVE';
    }, [cardData]);

    const [sorting, setSorting, resetSorting, setSearchEnabled, pagination, setPage, setPageSize] =
        useCardDetailsLimitsStore((state) => [
            state.sorting,
            state.setSorting,
            state.resetSorting,
            state.setSearchEnabled,
            state.pagination,
            state.setPage,
            state.setPageSize,
        ]);

    const { onSortChange } = useTableSorting({ sorting, setSorting, resetSorting, setSearchEnabled });

    const { data, isError, isLoading } = useGetLimits({
        cardId,
        clientId: cardData?.client?.clientId,
        productInstanceId: cardData?.productInstance?.productInstanceId,
        groupCode: cardData?.groupCode,
        holderId: cardData?.holder?.holderId,
        representativeId: cardData?.representativeId,
    });

    const setQueryParams = useCallback(
        (param: string, value: string) => {
            searchParams.set(param, value);
            setSearchParams(searchParams);
        },
        [searchParams, setSearchParams]
    );

    const handlePaginationChange = (event: { page: number; pageSize: number }) => {
        if (pagination.pageNumber !== event.page) {
            setPage(event.page);
        } else if (pagination.pageSize !== event.pageSize) {
            setPageSize(event.pageSize);
        }
        setSearchEnabled(true);
    };

    if (isLoading) {
        return <LoadingScreen />;
    }

    if (isError) {
        return <ErrorScreen errorMessage='Ошибка во время получения информации о лимитах' />;
    }

    if (!data) {
        return null;
    }

    return (
        <Styles.Box>
            <WrDrawer title='Фильтры' isOpen={filterOpened} onClose={() => setFilterOpened(false)}>
                <FiltersDrawerContent setOpened={setFilterOpened} />
            </WrDrawer>
            <LimitlModal />
            <Styles.Buttons>
                <WrButton dimension='s' appearance='secondary' onClick={() => setFilterOpened(true)}>
                    Фильтры
                </WrButton>
                <WrButton
                    disabled={isDisabled}
                    dimension='s'
                    appearance='secondary'
                    onClick={() => {
                        setQueryParams('limitModal', 'new');
                    }}
                >
                    Установить лимит
                </WrButton>
            </Styles.Buttons>

            <WrTable
                columnList={columnList(cardId, cardData?.status, setQueryParams)}
                data={data?.itemsList}
                idKey='limitId'
                onSortChange={onSortChange}
            />
            <WrPaginationOne
                onChange={handlePaginationChange}
                page={pagination.pageNumber}
                pageSize={pagination.pageSize}
                pageSizes={[10, 20, 30]}
                totalItems={pagination.totalItems ?? data?.itemsList.length}
            />
        </Styles.Box>
    );
};
