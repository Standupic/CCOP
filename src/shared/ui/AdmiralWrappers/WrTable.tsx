import type { Column, TableProps, TableRow } from '@admiral-ds/react-ui';
import { Table } from '@admiral-ds/react-ui';
import React from 'react';

export type WrColumnType = Column;
export type WrTableRowType = TableRow;

export const WrTable = (props: TableProps): JSX.Element => {
    const [cols, setCols] = React.useState(props.columnList);

    const handleResize = ({ name, width }: { name: string; width: string }) => {
        const newCols = cols.map((col) => (col.name === name ? { ...col, width } : col));
        setCols(newCols);
    };

    return (
        <>
            <Table {...props} rowList={props.rowList} columnList={cols} onColumnResize={handleResize} />
        </>
    );
};
