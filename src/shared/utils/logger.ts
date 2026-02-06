/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-explicit-any */

import { LOG_FOOTER, LOG_HEADER } from '../constants/logs';

export enum LogLevel {
    INFO = 'INFO',
    WARN = 'WARN',
    ERROR = 'ERROR',
}

interface LogEntry {
    level: LogLevel;
    message: string;
    timestamp: Date;
}

class Logger {
    log(level: LogLevel, ...args: any[]): void {
        const message = args.map((arg) => (typeof arg === 'object' ? JSON.stringify(arg, null, 2) : arg)).join(' ');

        let levelStyle = '';
        switch (level) {
            case LogLevel.INFO:
                levelStyle = 'color: blue; font-weight: bold;';
                break;
            case LogLevel.WARN:
                levelStyle = 'color: orange; font-weight: bold;';
                break;
            case LogLevel.ERROR:
                levelStyle = 'color: red; font-weight: bold;';
                break;
        }

        const headerStyle = 'font-weight: bold;';
        const msgStyle = 'font-weight: bold;';
        const footerStyle = 'font-weight: bold;';

        const entry: LogEntry = { level, message, timestamp: new Date() };
        const txt = `%c${LOG_HEADER}\n%c${level}: [${entry.timestamp.toLocaleDateString()} ${entry.timestamp.toLocaleTimeString()}]\n%c${message}\n%c${LOG_FOOTER}`;

        console.log(txt, headerStyle, levelStyle, msgStyle, footerStyle);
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
}

const logger = new Logger();
export default logger;
