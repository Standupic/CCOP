// Определяем интерфейс для queryParams
type QueryParams = Record<string, string | number | boolean | null | undefined>;

// Класс для работы с queryParams
export class QueryParamManager {
    private params: URLSearchParams;

    constructor(initialParams?: QueryParams) {
        this.params = new URLSearchParams(window.location.search);
        if (initialParams) {
            for (const [key, value] of Object.entries(initialParams)) {
                if (value !== undefined && value !== null) {
                    this.params.set(key, String(value));
                }
            }
        }
    }

    // Получение значения параметра по ключу
    get<T extends keyof QueryParams>(key: T): QueryParams[T] | undefined {
        const value = this.params.get(String(key));
        if (value === null) return undefined;
        return value as QueryParams[T];
    }

    // Установка значения параметра по ключу
    set<T extends keyof QueryParams>(key: T, value: QueryParams[T]): void {
        if (value !== undefined && value !== null) {
            this.params.set(String(key), String(value));
            this.updateUrl();
        } else {
            this.remove(key);
        }
    }

    // Удаление параметра по ключу
    remove(key: keyof QueryParams): void {
        this.params.delete(String(key));
        this.updateUrl();
    }

    // Обновление URL с новыми параметрами
    private updateUrl(): void {
        window.history.pushState({}, '', `${window.location.pathname}?${this.params.toString()}`);
    }

    // Получение всех параметров
    getAll(): QueryParams {
        const result: QueryParams = {};
        for (const [key, value] of this.params.entries()) {
            result[key] = value;
        }
        return result;
    }

    // Проверка наличия параметра
    has(key: keyof QueryParams): boolean {
        return this.params.has(String(key));
    }
}
