import type { Column, TableProps, TableRow } from '@admiral-ds/react-ui';
import { Table } from '@admiral-ds/react-ui';
import React from 'react';

export type WrColumnType = Column;
export type WrTableRowType = TableRow;

/**
 * Интерфейс пропсов для компонента WrTable.
 * Расширяет интерфейс TableProps, исключая свойство rowList.
 * Добавляет дополнительные свойства data и idKey.
 *
 * @template T - Тип данных строки таблицы.
 * @property {T[]} [data] - Массив данных для отображения в таблице.
 * @property {keyof T} [idKey] - Ключ объекта данных, используемый как уникальный идентификатор строки.
 */
interface WrTableProps<T> extends Omit<TableProps, 'rowList'> {
    data?: T[];
    idKey?: keyof T;
}

const rowList = <T,>(data?: T[], idKey?: keyof T) => {
    const res: TableRow[] = [];
    if (!data) {
        return [];
    }

    try {
        data.map((item, index) => {
            res.push({
                ...item,
                id: idKey ? (item[idKey] as string) : index,
            });
        });
    } catch (error) {
        throw new Error(`Ошибка во время формирования строк таблицы: ${error}`);
    }

    return res;
};

/**
 * Компонент WrTable отображает таблицу с возможностью изменения ширины колонок.
 *
 * Откинул параметр 'rowList', данные передавать напрямую в `data`.
 *
 * Для совместимости введен `idKey` - что бы указывать какое поле `data` использовать в качестве айди
 * @param data - Данные для отображения в таблице.
 * @param idKey - Ключ используемый как `id`, в случае если в data поля `id` - нет, если undefined будет использован индекс.
 * @param props - Остальные свойства компонента.
 * @returns Возвращает JSX-элемент с таблицей.
 */
export const WrTable = <T,>({ data, idKey, ...props }: WrTableProps<T>): JSX.Element => {
    const [cols, setCols] = React.useState(props.columnList);

    const handleResize = ({ name, width }: { name: string; width: string }) => {
        const newCols = cols.map((col) => (col.name === name ? { ...col, width } : col));
        setCols(newCols);
    };

    return (
        <>
            <Table {...props} rowList={rowList(data, idKey)} columnList={cols} onColumnResize={handleResize} />
        </>
    );
};
