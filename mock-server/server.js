const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('./mock-server/db.json');
const middlewares = jsonServer.defaults();
const crypto = require('crypto');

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
    const hasFilter = filter.dpan || filter.tin || filter.accountNumber;

    if (!hasFilter) {
        return res.status(400).json({ code: 'BAD_REQUEST', message: 'Укажите хотя бы один критерий поиска' });
    }

    let cards = router.db.get('cardsSearch').value();
    if (filter.dpan) {
        if (/^\d+$/.test(filter.dpan)) {
            const prefix = filter.dpan.slice(0, 6);
            cards = cards.filter((card) => card.maskedPan?.includes(prefix));
        } else {
            cards = cards.filter((card) => card.dpan === filter.pan);
        }
    }
    if (filter.encryptedPan) {
        cards = cards.filter((card) => card.encryptedPan === filter.encryptedPan);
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
