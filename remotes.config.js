/**
 * @typedef {{testEnvironmentName: string}} RemotesConfig
 */

/**
 *
 * @type {Object.<'production' | 'st' | 'ift', RemotesConfig>}
 */

// Обратите внимание на наличие двух! нижних подчёркиваний в имени переменной окружения для продакшион
const remotes = {
    production: {
        testEnvironmentName: '${PROJECT__ENVIRONMENT_NAME}',
    },
    st: {
        testEnvironmentName: 'https://ms-ccop-m131-lan-hms-bff.ccop-akul-dev.innodev.local/api/front/v1',
    },
    ift: {
        testEnvironmentName: 'https://ms-ccop-m131-lan-hms-bff.ccop-akul-ift.test.vtb.ru/api/front/v1',
    },
};

/**
 *
 * @param stand {('st'|'production'|'ift')}
 * @return {{ testEnvironmentName: string}}
 */
function getRemote(stand) {
    switch (stand) {
        case 'production':
            console.log('Use production remotes');
            return remotes['production'];
        case 'st':
            console.log('Use development remotes');
            return remotes['st'];
        case 'ift':
            console.log('Use ift remotes');
            return remotes['ift'];
        default:
            throw new Error('Unknown mode ' + stand);
    }
}

module.exports = { getRemote };
