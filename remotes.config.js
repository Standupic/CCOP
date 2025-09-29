/**
 * @typedef {{testEnvironmentName: string}} RemotesConfig
 */

/**
 *
 * @type {Object.<'production' | 'development' | 'ST1' | 'ST2' | 'ST3' | 'ST4', RemotesConfig>}
 */

// Обратите внимание на наличие двух! нижних подчёркиваний в имени переменной окружения для продакшион
const remotes = {
    production: {
        testEnvironmentName: '${PROJECT__ENVIRONMENT_NAME}',
    },
    development: {
        testEnvironmentName: 'https://ms-ccop-m131-lan-hms-bff.ccop-akul-dev.innodev.local/api/front/v1',
    },
    ST2: {
        testEnvironmentName: 'http://testHostName/testApiName',
    },
};

/**
 *
 * @param mode {('development'|'production')}
 * @param standNumber {undefined|1|2|3|4}
 * @return {{ testEnvironmentName: string}}
 */
function getRemote(mode, standNumber) {
    if (standNumber) {
        console.log(`Use ST${standNumber} remotes`);
        return remotes['ST' + standNumber];
    } else {
        switch (mode) {
            case 'production':
                console.log('Use production remotes');
                return remotes['production'];
            case 'development':
                console.log('Use development remotes');
                return remotes['development'];
            default:
                throw new Error('Unknown mode ' + mode);
        }
    }
}

module.exports = { getRemote };
