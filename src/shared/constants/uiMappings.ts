import type { TransactionKind, TransactionLifePhaseEnum } from '../model';
import { CardStatusEnum, SourceInfoEnum } from '../model';

export const CARD_PRODUCT_MAPPING: Record<string, string> = {
    SMB_UBC_MR_22002461_001: 'Виртуальная универсальная бизнес-карта',
    SMB_UBC_MR_22002461_002: 'Именная универсальная бизнес-карта',
    SMB_UBC_MR_22002461_003: 'Неименная универсальная бизнес-карта',
    SMB_UBC_MR_22002462_001: 'Премиальная универсальная бизнес-карта',
    CIB_NKP_MR_22002464_001: 'Новый карточный продукт – виртуальная карта',
    CIB_NKP_MR_22002464_002: 'Новый карточный продукт – карта с пластиком',
    SMB_UBC_MR_22002461_004: 'Виртуальная универсальная бизнес-карта к РС',
    SMB_UBC_MR_22002462_002: 'Премиальная универсальная бизнес-карта к РС',
    SMB_UVR_VS_429565_001: 'Виртуальная универсальная карта (цифровой носитель, цифровой+пластиковый носитель)',
    SMB_UVR_MC_558518_001: 'Виртуальная универсальная карта (цифровой носитель, цифровой+пластиковый носитель)',
    SMB_UPR_VS_429565_001: 'Премиальная универсальная карта',
    SMB_UVR_MR_22002461_001: 'Виртуальная универсальная карта (цифровой носитель, цифровой+пластиковый носитель)',
    SMB_UNM_MR_22002461_001: 'Именная универсальная карта',
    SMB_UNN_MR_22002461_001: 'Неименная универсальная карта',
    SMB_UPR_MR_22002462_001: 'Премиальная универсальная карта',
    SMB_UVR_VS_429040_001: 'Виртуальная универсальная карта (цифровой носитель, цифровой+пластиковый носитель)',
    SMB_UVR_MC_558636_001: 'Виртуальная универсальная карта (цифровой носитель, цифровой+пластиковый носитель)',
    SMB_UVR_MR_22002205_001: 'Виртуальная универсальная карта (цифровой носитель, цифровой+пластиковый носитель)',
    SMB_UNM_MC_558518_001: 'Именная универсальная карта',
    SMB_UNM_VS_429565_001: 'Именная универсальная карта',
    SMB_UNN_MC_558518_001: 'Неименная универсальная карта',
    SMB_UNN_VS_429565_001: 'Неименная универсальная карта',
    SMB_UVR_MR_22000211_001: 'Виртуальная универсальная карта',
    SMB_UPR_MR_22002485_001: 'Премиальная универсальная карта (цифра+пластик)',
};

export const ACCOUNT_STATUS_MAPPING: Record<string, string> = {
    '0': 'Закрыт',
    '1': 'Открыт',
    '2': 'Зарезервирован',
    '3': 'Аннулирован',
    '4': 'В процессе закрытия',
};

export const OPERATION_SELECTION_CODE_MAPPING: Record<string, string> = {
    CASH: 'Снятие наличных средств с карты без ограничений',
    CASH_ATM_POS: 'Снятие через банкомат (АТМ) и кассу (ПВН) с использованием чиповой карты',
    CASH_POS_VTB: 'Снятие через кассу (ПВН) в сети ВТБ',
    RETAIL_POS: 'Оплата в точках продаж (через терминалы)',
    RETAIL_ECOM: 'Оплаты в интернете',
    RETAIL_ECOM_QRC: 'Оплаты в интернете при помощи QR и ссылок',
    PAYMENT: 'Переводы с карты',
    PAYMENT_CREDIT: 'Переводы на карту',
    DEPOSIT: 'Внесение наличных через банкомат (ATM) ВТБ и Почта Банка',
    DEPOSIT_POS: 'Внесение наличных через кассу (ПВН) в любом банке',
    DEPOSIT_POS_VTB: 'Внесение наличных  через кассу (ПВН) в сети ВТБ',
    REVERSE: 'Отмена определенных операций (внесение наличных, возврат товара, кредитовая часть перевода)',
    CONTRACT_INFO: 'Просмотр баланса',
    PIN_CHANGE: 'Смена ПИНа',
    CHECK_TOKEN: 'Проверка токена -проверка статуса карты при некоторых вариантах пополнения',
    MINI_STATEMENT: 'Запрос мини-выписки',
    RETURN: 'Возврат товара',
    RETAIL: 'Покупки (все)',
    ALL: 'Общие расходы (покупки + снятие наличных)',
    SUSPICIOUS_MCC: 'MCC, подозрительные на quasi cash, азартные игры',
    CASH_WITHDRAWAL_BY_CARD: 'Снятие наличных по карте с чипом в ATM, кассе (ПВН)',
    ADJUSTMENT: 'Возмещение по претензиям',
};

export const OPERATION_LIFE_PHASE_MAPPING: Record<TransactionLifePhaseEnum, string> = {
    AUTH: 'Авторизация',
    CHARGEBACK: 'Спор (банк-эмитент списывает сумму с банка-эквайера)',
    CHARGEBACK2: 'Второй этап спора',
    CHARGEBACK2NOTIFY: 'Уведомление о втором Chargeback',
    CHARGEBACK_NOTIFY: 'Уведомление о получении Chargeback',
    PRESENTMENT: 'Клиринг',
    PRESENTMENT_NOTIFY: 'Уведомление о клиринговой операции',
    PRESENTMENT_RS: 'Ответ на Клиринг',
    REPRESENTMENT: 'Оспаривание Chargeback',
    REPRESENTMENT_NOTIFY: 'Уведомление о создании Representment',
    RETRIEVAL: 'Запрос документов',
    RETRIEVAL_NOTIFY: 'Уведомление о создании Retrieval',
    RETRIEVAL_RS: 'Ответ на запрос документов',
    RETRIEVAL_RS_NOTIFY: 'Уведомление, что ответ на Retrieval отправлен',
    SINGLE: 'Авторизация и финансовое списание происходят одновременно',
    SINGLE_NOTIFY: 'Уведомление о Single-операции',
    SINGLE_RS: 'Ответ на Single-запрос',
    TERMINAL_COMPLETION: 'Финализация операции со стороны терминала',
    WRITEOFF_DEFERRED_NOTIFY: 'Уведомление об отложенном списании',
    WRITEOFF_DEFERRED: 'Отложенное списание',
};

export const TRANSACTION_KIND_MAPPING: Record<TransactionKind, string> = {
    GOODS: 'Покупка',
    CASH: 'Выдача наличных',
    GOODS_WITH_CASHBACK: 'Покупка со сдачей',
    QUASI_CASH: 'Квази-кеш (ставки, тотализаторы и др.)',
    GET_CONTRACT_INFO: 'Запрос баланса',
    GET_TOKEN_INFO: 'Запрос мини-выписки',
    DEPOSIT: 'Внесение наличных',
    RETURN: 'Возврат',
    PAYMENT_DEBIT: 'P2P дебетовая, переводы',
    PAYMENT_CREDIT: 'P2P кредитовая, переводы',
    CHECK_TOKEN: '',
    PIN_CHANGE: '',
    UNKNOWN_VALUE: '',
};

export const LIMIT_STATUS_MAPPING: Record<string, string> = {
    ACTIVE: 'активный',
    NOT_ACTIVE: 'неактивный',
    DELETED: 'удаленный',
};

export const LIMIT_PERIOD_MAPPING: Record<string, string> = {
    DAY: 'день (сутки с 0ч00мин до 0ч00мин следующего дня)',
    WEEK: 'неделя с понедельника по воскресенье',
    MONTH: 'месяц с 1 по последнее число',
    YEAR: 'год с 1 января до 31 декабря',
    SINGLE: 'на одну операцию',
    SLIDING_DAYS: 'в течение последних суток',
    SLIDING_HOURS: 'в течение последнего часа',
    SLIDING_MINUTES: 'в течение последней минуты',
    FOREVER: 'невозобновляемый лимит на весь срок действия',
};

export const LIMIT_LEVEL_MAPPING: Record<string, string> = {
    CARD: 'на карту',
    GROUP: 'на групповой контракт',
    PRODUCT_INSTANCE: 'на карт-счет',
    HOLDER: 'на держателя карты',
    CLIENT: 'на клиента ЮЛ',
    REPRESENTATIVE: 'на представителя ЮЛ',
};

export const TERMINAL_TYPE_MAPPING: Record<string, string> = {
    Adm: 'депозитная машина',
    Atm: 'банкомат',
    Ecom: 'онлайн платежи',
    Pos: 'ПОС-терминал',
    Man: 'ручной',
    Sst: 'самообслуживание',
};

export const TERMINAL_TYPE_MAPPING_BADGES: Record<string, string> = {
    Pos: `(Point of Sale)\nТерминал, расположенный на точке продаж`,
    Atm: `(Automated Teller Machine)\nБанкомат`,
    Ecom: `(E-commerce)\nОнлайн платежи через интернет`,
    Man: `(Manual)\nРучная обработка операции без онлайн-связи`,
    Adm: `(Automated Deposit Machine)\nДепозитный банкомат. Для приёма наличных денежных средств.`,
    Sat: `(Self-Service Automated Terminal)\nТерминал самообслуживания`,
};

export const CARD_ENTRY_MODE_MAPPING: Record<string, string> = {
    BarCode: 'Bar Code',
    ConsumerPresentedQrc: 'Consumer-Presented QR',
    CredentialOnFile: 'Credential on File',
    ECommerce: 'E-Commerce',
    ECommerceIcc: 'E-Commerce with ICC',
    Fallback: 'Fallback from ICC',
    FallbackToManual: 'Fallback from ICC to Manual',
    Icc: 'ICC',
    IccContactless: 'ICC - Contactless',
    IccTrackOnly: 'ICC - Track Only',
    MagStripe: 'Magnetic Stripe',
    MagStripeFull: 'Magnetic Stripe - Full',
    MagStripeContactless: 'Magnetic Stripe - Contactless',
    MailPhoneOrder: 'Mail/Phone Order',
    Manual: 'Manual',
    Ocr: 'OCR',
    Server: 'Server',
    Voice: 'Voice',
};

export const AUTHENTICATION_MODE_MAPPING = {
    '3DS_w/o_CVV':
        'Операция с 3ds, без cvv.В составе объекта  operationSelection {} всегда передается вместе с атрибутом "cardEntryMode" = ["ECommerceIcc", "ECommerce"] ',
    'w/o_3DS':
        'Операция без 3ds.В составе объекта  operationSelection {} всегда передается вместе с атрибутом "cardEntryMode" = ["ECommerceIcc", "ECommerce"]',
};

export const CARD_STATUS_MAPPING: Record<CardStatusEnum, string> = {
    NEW: `Новая (${CardStatusEnum.NEW})`,
    LOCKED: `Не активирована (${CardStatusEnum.LOCKED})`,
    ACTIVE: `Активная (${CardStatusEnum.ACTIVE})`,
    BLOCKED: `Заблокирована банком (${CardStatusEnum.BLOCKED})`,
    LOST: `Потеряна (${CardStatusEnum.LOST})`,
    STOLEN: `Украдена (${CardStatusEnum.STOLEN})`,
    DEACTIVATED: `Заблокирована клиентом (${CardStatusEnum.DEACTIVATED})`,
    DAMAGED: `Испорчена (${CardStatusEnum.DAMAGED})`,
    COMPROMISED: `Скомпрометирована (${CardStatusEnum.COMPROMISED})`,
    CLOSED: `Закрыта (${CardStatusEnum.CLOSED})`,
} as const;

export const LIMIT_TYPE_CODE_MAPPING = {
    CASH: 'Снятие наличных средств в карты',
    RETAIL: 'Покупки, включают в себя все виды покупок',
    ALL: 'Все расходные операции / Общие расходы, включают в себя снятие наличных+покупки',
};

export const LIMIT_SOURCE_MAPPING = {
    ОБЩЕБАНКОВСКИЙ: SourceInfoEnum.BANK,
    ИНДИВИДУАЛЬНЫЙ: SourceInfoEnum.INDIVIDUAL,
} as const;
