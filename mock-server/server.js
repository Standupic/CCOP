const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('./mock-server/db.json');
const middlewares = jsonServer.defaults();
const crypto = require('crypto');
const { decryptEncryptedPan } = require('jiti')(__filename)('../src/shared/utils/cryptoUtils.ts');

// RSA private key paired with forms.publicKey in db.json (mock only)
const PRIVATE_KEY_PEM = `-----BEGIN PRIVATE KEY-----
MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC5XcYDaRTb+/pl
i7WCVT54Uhce/83SW2QMSYxqE2mhoM6cnoub/aoSLoPgvXwq5uwEC1js5eu+RBvV
wA2+mFUoiNwNZbFTblL9MZqt1zS94LU/Kuxo0k0qnCZkp0yq3UkuNo0PVSLw2e82
cK5+E8IqLbyFClF1b1vyaqbuuVc0UfogXSfCHXoyKzB++ZTYB1KQqCfA+cCD3HlD
sqvzjNToM0slKDn9nr5Z/r4ehoSt0GreoXjU/NXOInOb4xLNJ71NXIU6bOtsUYbG
ggadf7ij2mJT2FsI1uJBC5Ep4NMowtjGU7exl8GGKONljXz1fS8H1ZQukjIboGAW
kZpI2z9zAgMBAAECggEAEOsPnxEQr9FMNcduDhK0rGulo5UqVmgz9fEiiS3zZqaU
JPRNfrPEuXsYW0NAGXRRFz9n4ttLTGbP+Y7ZUkt5/kSbfPeKmzhHB8fmu7YYILpp
IHZM9HY5R8nPsUEZvMCMpNSixEL7eOsTK69WJbis8IeTHLtn2uWKiVIVoVU2Mdaf
VwfEw/NRSuGAfaWOird5Xj1+w5/+ZCXIrPFV0k7ZkVtZ+ND+bnkOZ385Sa9+fcdZ
qNbZyyg8ziO80I7g0AlXYXDp/fXwMMyFEEVlq8Mpvu/l1U6/Hy1M+K3Ixihc6EuR
sFeg30FwMbqnjLZcR9jiRMwYCF6K+x083w8EZByDBQKBgQD+BIsfm3gp3VpA5427
3aj8hjvuxRgxK89h0eG6e6kHlrfAQook9y//k2biYXMODV8wleY/XE/1YWUp65Xc
DY8SSF96yKCjMmDVqgweJkU+i+AkCxTLFYczW657apNH34Svo5zECeIN0b7+FV3i
ZsKchBP8xCRHpz0PQde0DX4EJQKBgQC60BVn1t2VZlnarZFJzgzCHpY1NmWtuZTr
rF0/Sp96tUVjX/nlXsp3yr07E49bm+8O68W0WI24iqza6cWcp9Ym3dueMNUoCBea
B79qzVirx1E9yIOwOU/OI8u+KZDoBiK0v59L3jjRVeu2paMjkYZqz6pb7V5X8r3V
4RQOiu5VtwKBgQCmctO3ImjbBfDeFt0I/XZ+AnfDPeNcVRjPQHhpeh6ImnpNwUxE
bLVHA4+nR7PcwWZer9rwKc07PVbM4VKRn1Dg6gumqVCZn6lUWNkX6Hv3QDDfbWNy
r+in/quWs39O2WhYrx1KWC+IXqiIVffvIubjKKjwOJaNXUjldn+hvDWXAQKBgAh6
763SDCb/CW8q1+CQ0PVy7ACoYn87YG4+WdFIsuqgFfFH5xEpd2lus55d6fEPqA92
Vng0WOKasPQTDpxo5gjHo3OP5e02SNP+LAtOHQtXNfHnC0tRnrTN3S7ZtjFCLgsk
c7e+87dU/ilBZaF0trRcjvAzW0gExedSm1V5qw4LAoGAUSqFWX+1y/xMrTaDB8eu
AeEqOOmkLv4RLxrC3XhjaO23wAmcDuJqmumopRv+tSDIYN2+/lXBIy+YD2d1xWPd
0cd9lGMGNB6PrZb8Edpfo6Blef2BmWZTZmUbQe5FWmVSn9UqwG83s1Ohznlawl7K
Fvi8W/HnLMVJLXzRIwmui18=
-----END PRIVATE KEY-----`;

// Set default middlewares (logger, static, cors and no-cache)
server.use(middlewares);

// To handle POST, PUT and PATCH you need to use a body-parser
// You can use the one used by JSON Server
server.use(jsonServer.bodyParser);

// Custom routes
server.get('/forms/init', (req, res) => {
    // this route should return error
    // res.status(500).json(router.db.get('error').value());
    res.json(router.db.get('forms').value());
});

server.post('/cards/search', (req, res) => {
    const { filter = {}, pagination = {} } = req.body;
    const hasFilter = filter.dpan || filter.tin || filter.accountNumber || filter.encryptedPan;

    if (!hasFilter) {
        return res.status(400).json({ code: 'BAD_REQUEST', message: 'Укажите хотя бы один критерий поиска' });
    }

    let cards = router.db.get('cardsSearch').value();
    if (filter.dpan) {
        if (/^\d+$/.test(filter.dpan)) {
            const prefix = filter.dpan.slice(0, 6);
            cards = cards.filter((card) => card.maskedPan?.includes(prefix));
        } else {
            cards = cards.filter((card) => card.dpan === filter.dpan);
        }
    }
    if (filter.encryptedPan) {
        let pan;
        try {
            pan = decryptEncryptedPan(filter.encryptedPan, PRIVATE_KEY_PEM);
        } catch (error) {
            return res.status(400).json({
                code: 'BAD_REQUEST',
                message: 'Не удалось расшифровать encryptedPan',
            });
        }

        const prefix = pan.slice(0, 6);
        cards = cards.filter((card) => card.maskedPan?.includes(prefix));
    }
    if (filter.tin) {
        cards = cards.filter((card) => card.client?.tin === filter.tin);
    }
    if (filter.accountNumber) {
        cards = cards.filter((card) => card.accountNumber === filter.accountNumber);
    }

    if (cards.length === 0) {
        return res.status(404).json({ code: 'NOT_FOUND', message: 'Карты не найдены' });
    }

    const pageNumber = pagination.pageNumber || 1;
    const pageSize = pagination.pageSize || 10;
    const totalItems = cards.length;
    const totalPages = Math.ceil(totalItems / pageSize);
    const startIndex = (pageNumber - 1) * pageSize;

    res.json({
        itemsList: cards.slice(startIndex, startIndex + pageSize),
        pagination: { pageNumber, pageSize, totalItems, totalPages },
    });
});

server.get('/cards/:cardId', (req, res) => {
    const card = router.db.get('cards').find({ cardId: req.params.cardId }).value();
    if (!card) {
        return res.status(404).json({ code: 'NOT_FOUND', message: 'Card not found' });
    }
    res.json(card);
});

server.post('/cards/:cardId/status', (req, res) => {
    res.status(200).send();
});

server.post('/limits/search', (req, res) => {
    const limits = router.db.get('limits').value();
    // Simple filtering by cardId for demonstration purposes
    // const filteredLimits = limits.filter((limit) => limit.cardId === req.body.filter.cardId);
    res.json({ itemsList: limits });
});

server.get('/limits/:limitId', (req, res) => {
    // const limit = router.db.get('limitDetails').find({ limitId: req.params.limitId }).value();
    const limit = router.db.get('limitDetails').value();
    if (!limit) {
        return res.status(404).json({ code: 'NOT_FOUND', message: 'Limit not found' });
    }
    res.json(limit);
});

server.delete('/limits/:limitId', (req, res) => {
    const limitIndex = router.db.get('limits').findIndex({ limitId: req.params.limitId }).value();
    if (limitIndex === -1) {
        return res.status(404).json({ code: 'NOT_FOUND', message: 'Limit not found' });
    }
    router.db.get('limits').splice(limitIndex, 1).write();
    res.status(200).send('Limit deleted');
});

server.post('/limits', (req, res) => {
    const newLimit = req.body;
    // newLimit.limitId = Math.random().toString(36).substr(2, 9); // Generate a random ID
    // router.db.get('limits').push(newLimit).write();
    res.status(200).json(newLimit);
});

server.put('/limits', (req, res) => {
    const newLimit = req.body;
    // newLimit.limitId = Math.random().toString(36).substr(2, 9); // Generate a random ID
    // router.db.get('limits').push(newLimit).write();
    res.status(200).json(newLimit);
});

server.post('/operations/search', (req, res) => {
    const index = 10;
    const operation = router.db.get('operations').value();
    const operations = Array.from({ length: 25 }, () => ({
        ...operation,
        operationId: crypto.randomUUID(),
        dpan: req.body.filter.pan
            ? req.body.filter.pan.substring(0, index) + 'A' + req.body.filter.pan.substring(index + 1)
            : operation.dpan,
    }));

    // Pagination
    const pagination = req.body.pagination;
    const pageNumber = pagination.pageNumber || 1;
    const pageSize = pagination.pageSize || 10;
    const totalItems = operations.length;
    const totalPages = Math.ceil(totalItems / pageSize);

    // Вычисляем начальный и конечный индексы для среза массива
    const startIndex = (pageNumber - 1) * pageSize;
    const endIndex = startIndex + pageSize;

    // Получаем нужную часть массива операций
    const paginatedOperations = operations.slice(startIndex, endIndex);
    res.json({ itemsList: paginatedOperations, pagination: { pageNumber, pageSize, totalItems, totalPages } });
});

server.get('/operations/:operationId', (req, res) => {
    const operation = router.db.get('operationDetails').value();
    if (!operation) {
        return res.status(404).json({ code: 'NOT_FOUND', message: 'Operation not found' });
    }
    res.json(operation);
});

server.post('/operations/:operationId/reversal/execute', (req, res) => {
    const response = router.db.get('reversal').value();
    res.json(response);
    // res.status(500).json(router.db.get('error').value());
});

server.post('/tasks', (req, res) => {
    const newTask = router.db.get('tasks').value();
    // newTask.id = Math.random().toString(36).substr(2, 9); // Generate a random ID
    // router.db.get('tasks').push(newTask).write();

    // res.status(500).json(router.db.get('error').value());
    res.status(200).json(newTask);
});

server.get('/dictionaries/mcc', (req, res) => {
    const dict = router.db.get('dictionaries').get('mcc').value();
    if (!dict) {
        return res.status(404).json({ code: 'NOT_FOUND', message: 'Dict mcc not found' });
    }
    res.json(dict);
});

server.get('/dictionaries/okv', (req, res) => {
    const dict = router.db.get('dictionaries').get('okv').value();
    if (!dict) {
        return res.status(404).json({ code: 'NOT_FOUND', message: 'Dict okv not found' });
    }
    res.json(dict);
});

server.get('/dictionaries/oksm', (req, res) => {
    const dict = router.db.get('dictionaries').get('oksm').value();
    if (!dict) {
        return res.status(404).json({ code: 'NOT_FOUND', message: 'Dict oksm not found' });
    }
    res.json(dict);
});

server.get('/cards/:cardId/sensitive', (req, res) => {
    res.status(200).json();
});

server.get('/operations/:operationId/sensitive', (req, res) => {
    res.status(200).json();
});

// Use default router
server.use(router);
server.listen(3000, () => {
    console.log('JSON Server is running on port 3000');
});
