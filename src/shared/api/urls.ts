import { ENV } from './config';

/* eslint-disable sonarjs/no-commented-code */
export enum Stand {
    DEV = 'dev',
    IFT = 'ift',
    PREPROD = 'pre',
    PROD = 'prod',
}

// m130 URLS
// ms-ccop-m130-lan-ui.ccop-akul-dev.innodev.local - DEV
// ms-ccop-m130-lan-ui.ccop-akul-rr.test.vtb.ru - PREPROD
// ms-ccop-m130-lan-ui.ccop.region.vtb.ru - PROD
// m131 URLS
// ms-ccop-m131-lan-hms-bff.ccop-akul-ift.test.vtb.ru/api/front/v1 - IFT

const HOST_IFT = 'ms-ccop-m130-lan-ui.ccop-akul-ift.test.vtb.ru';

const HOST_IFT_ERMO = 'epa-ig-if-lb.test.vtb.ru';
const HOST_PREPROD_ERMO = 'epa-ig-rr-lb.test.vtb.ru';
// const HOST_HOTFIX_ERMO = 'epa-ig-hf-lb.test.vtb.ru';

const BASE_MOCK_URL = 'http://localhost:3000';
const BASE_TYK_DEV = `https://ms-ccop-m131-lan-hms-bff.ccop-akul-dev.innodev.local/api/front/v1`;
const BASE_TYK_IFT = 'https://iftykc-gw-fapi-main-lb.test.vtb.ru/inside/public/main/frontapi/kib/ccop/akulBff/v1';
const BASE_TYK_PREPROD = 'https://rrtykc-gw-fapi-main-lb.test.vtb.ru/inside/public/main/frontapi/kib/ccop/akulBff/v1';
const BASE_TYK_PROD = 'https://tyk-gw-fapi-main-lb.region.vtb.ru/inside/public/main/frontapi/kib/ccop/akulBff/v1';

export const getStand = (): Stand => {
    const { host } = window.location;
    const stand = Stand.PROD;

    if (host.includes(Stand.DEV) || host.includes('localhost')) {
        return Stand.DEV;
    }

    if (host.includes(HOST_IFT_ERMO) || host.includes(HOST_IFT)) {
        return Stand.IFT;
    }

    if (host.includes(HOST_PREPROD_ERMO)) {
        return Stand.PREPROD;
    }

    return stand;
};

export const API_URL = {
    [Stand.DEV]: ENV.useMocks ? BASE_MOCK_URL : BASE_TYK_DEV,
    [Stand.IFT]: BASE_TYK_IFT,
    [Stand.PREPROD]: BASE_TYK_PREPROD,
    [Stand.PROD]: BASE_TYK_PROD,
}[getStand()];
