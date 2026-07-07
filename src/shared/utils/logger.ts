/* eslint-disable sonarjs/no-nested-template-literals */
/* eslint-disable sonarjs/no-nested-conditional */

/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-explicit-any */

export enum LogLevel {
    DEBUG = 'DEBUG',
    INFO = 'INFO',
    WARN = 'WARN',
    ERROR = 'ERROR',
}

class Logger {
    private minLevel: LogLevel = LogLevel.INFO; // По умолчанию — INFO
    private isBrowser: boolean = typeof window !== 'undefined';

    constructor(minLevel: LogLevel = LogLevel.INFO) {
        this.minLevel = minLevel;
    }

    private formatMessage(...args: any[]): string {
        return args
            .map((arg) => {
                if (arg === null) return 'null';
                if (arg === undefined) return 'undefined';
                if (typeof arg === 'object') {
                    try {
                        // Более безопасный JSON — с фильтром циклов
                        return JSON.stringify(
                            arg,
                            (key, value) =>
                                typeof value === 'object' && value !== null
                                    ? value instanceof Date
                                        ? value.toISOString()
                                        : value
                                    : value,
                            2
                        );
                    } catch (e) {
                        //@ts-expect-error some error
                        return `[Error serializing object: ${e.message}]`;
                    }
                }
                return String(arg);
            })
            .join(' ');
    }

    private getStack(): string {
        const stack = new Error().stack?.split('\n').slice(3).join('\n'); // Пропускаем 3 верхних уровня (this.log, this.info и т.д.)
        return stack || '';
    }

    private log(level: LogLevel, ...args: any[]): void {
        if (this.compareLevels(level, this.minLevel) < 0) return; // Пропускаем, если уровень ниже порога
        const key = 'IS_LOGGING';
        const defaultValue = false;
        const isLogging = localStorage.getItem(key);
        const isLoggingParsed = isLogging !== null ? (JSON.parse(isLogging) as boolean) : defaultValue;
        if (!isLoggingParsed) return;

        const message = this.formatMessage(...args);
        const timestamp = new Date();
        const stack = level === 'ERROR' ? this.getStack() : undefined;

        // --- Вывод в консоль (с стилями только в браузере) ---
        if (this.isBrowser) {
            const colorMap: Record<LogLevel, string> = {
                [LogLevel.DEBUG]: 'color: cyan; font-weight: bold;',
                [LogLevel.INFO]: 'color: blue; font-weight: bold;',
                [LogLevel.WARN]: 'color: orange; font-weight: bold;',
                [LogLevel.ERROR]: 'color: red; font-weight: bold;',
            };

            const levelStyle = colorMap[level];
            const msgStyle = 'font-weight: normal; color: #e4eff7;';

            const timestampStr = `${timestamp.toLocaleDateString()} ${timestamp.toLocaleTimeString()}.${timestamp.getMilliseconds().toString().padStart(3, '0')}`;
            const txt = `%c${level}: [${timestampStr}]%c\n${message}\n${stack ? `%c${stack}` : ''}`;

            if (stack) {
                console.log(txt, levelStyle, msgStyle, 'color: gray; font-size: 0.8em;');
            } else {
                console.log(txt, levelStyle, msgStyle);
            }
        } else {
            // Node.js — чистый текст
            const timestampStr = timestamp.toISOString();
            const stackLine = stack ? `\n${stack}` : '';
            console.log(`${level}: [${timestampStr}] ${message}${stackLine}`);
        }
    }

    private compareLevels(a: LogLevel, b: LogLevel): number {
        const levels = [LogLevel.DEBUG, LogLevel.INFO, LogLevel.WARN, LogLevel.ERROR];
        return levels.indexOf(a) - levels.indexOf(b);
    }

    debug(...args: any[]): void {
        this.log(LogLevel.DEBUG, ...args);
    }

    info(...args: any[]): void {
        this.log(LogLevel.INFO, ...args);
    }

    warn(...args: any[]): void {
        this.log(LogLevel.WARN, ...args);
    }

    error(...args: any[]): void {
        this.log(LogLevel.ERROR, ...args);
    }

    // --- Полезные утилиты ---
    setMinLevel(level: LogLevel): void {
        this.minLevel = level;
    }

    getMinLevel(): LogLevel {
        return this.minLevel;
    }
}

// --- Экспорт singleton-экземпляра ---
const logger = new Logger(LogLevel.INFO); // Можно изменить на DEBUG в dev
export default logger;
