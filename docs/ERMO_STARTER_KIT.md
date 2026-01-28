# Ermo-starter-kit

### Введение

Репозиторий предназначен для быстрого старта разработки встраиваемого СУБО в Единое Рабочее Место Оператора (далее ЕРМ).

В starter-kit находятся:

[x] Пример файла .npmrc в который необходимо авторизоваться<br> [x] Необходимые зависимости (включая версию React) и его
package.lock<br> [x] Настроенные: eslint, husky, tsconfig, webpack, и prettier конфиги<br>

> А также будут встречаться комментарии в самих файлах кода

## Инструкция по запуску

1. Склонировать репозиторий
   [ermo-starter-kit](https://sfera.inno.local/sourcecode/projects/ERMO/repos/ermo-starter-kit/code/browse/branch/master)
2. Прописать в .npmrc пути до своих областей в нексусе.
3. Авторизоваться в каждый registry (npm login --auth-type=legacy
   --registry=https://sfera.inno.local/app/repo-ci-npm/api/repository/ermo-npm-proxy-group) (npm login
   --registry=https://sfera.inno.local/app/repo-ci-npm/api/repository/ccop-npm-proxy-group/)
4. npm i
5. npm run start

Проект может запускаться из 2 мест, в зависимости от окружения.<br> По умолчанию вебпак запускает `./src/index.js` <br>
Когда проект запускается через интеграцию с канальным приложением, то начальная точка вхождения это
`./src/app/exposes/ErmoStarterKitApp.tsx`

Оба варианта используют провайдеры из `./src/app/providers`

## Интеграция СУБО с ЕРМ

Взаимодействие канального приложения с встраиваемым происходит через `federation.config.json` файл. Он будет доступен на
хосте по адресу `https://.../remoteConfig.js`. <br> Файл будет парситься **вашим** конфигом из репозитория
[ermo-module-config](https://sfera.inno.local/sourcecode/projects/ERMO/repos/ermo-module-config/code/browse/branch/master).<br>
Учитывайте, что ваше СУБО будет вмонтировано в другое DOM дерево с наложенными styles, включая отступы.

> Важно <br> Полная документация интеграции с ЕРМ хранится в
> [Сфера.Знания](https://sfera.inno.local/knowledge/pages?id=291081)

> В ЕРМ на данный момент используется 16 реакт, но будет использоваться 17 (уточните актуальную версию у команды
> поддержки)

> React-router-dom: 5.2.0 (Если использовать эту же версию, можно словить проблему двух инстансов роутеров,
> рекомендуется использовать отличную версию роутера в минорных апдейтах, либо использовать 6-ю версию)

### Конфигурация ermo-module-config

Все поля описаны в файле `containerSchema.json`.<br>

> Важно <br> После любого изменения в репозитории необходимо повышать версию в файле `pom.xml`, чтобы изменения в
> конфигурациях сбилдились.

Файлы интеграций находятся в `./resources/container-config/${riscode}/`. <br> Минимальный набор параметров конфигурации
для работоспособности интеграции: <br>

- "$schema" - путь до схемы, которая принимается за родительскую, почти всегда `../../../containerSchema.json`
- "risCode" - название вашего общего проекта
- "containerName" - название вашего remoteEntry файла
- "path" - адресс вашего remoteEntry файла
- "hosts" - перечень стендов, для интеграции на S стендах
- "modules" - описание каких exposes надо взять и ограничения для них из вашего remoteEntry файла

Поле modules содержит в себе структуру

- moduleName - название конкретного expose из вашего `federation.config.json/exposes`
- menuHandlers - содержит в себе ограничения и кастомизацию для отображаемой интеграции

> Большое внимание здесь необходимо уделять параметру **containerName**, он должен совпадать с полем **name** из вашего
> `federation.config.json` файла!

### Пример

Необходимо интегрировать СУБО из проекта UPZP в канальное приложение ЕРМ.<br> Для этого нам необходимо:

1. Создать файл `ermoStarterKit.json` по адресу `./resources/container-config/UPZP/`
2. Заполнить его

````{
  "$schema": "../../../containerSchema.json",
  "risCode": "UPZP_ErmoStarterKit",
  "containerName": "ERMO_STARTER_KIT",
  "path": "/ui/cross/Вам скажет девопс/remoteEntry.js",
  "hosts": [
    {
      "environment": "s2-test",
      "host": "Вам скажет девопс"
    },
    {
      "environment": "develop",
      "host": "Вам скажет девопс"
    }
  ],
  "modules": [
    {
      "moduleName": "ErmoStarterKitApp",
      "menuHandlers": [
        {
          "menuType": "myApps",
          "categoryName": "ErmoStarterKit",
          "itemName": "Быстрый старт ЕРМ интеграции",
          "itemCode": "ErmoStarterKit",
          "sortOrder": 96,
          "parameters": {},
          "visibilityConstraints": [
            {
              "processes": [список ПО которые необходимы для попадания в данное СУБО],
              "roles": [список ролей который необходимы для попадания в данное СУБО]
            }
          ]
        }
      ]
    }
  ]
}```

````

## Используемые библиотеки ЕРМО

1. [@vtb-ermo/authorization](https://sfera.inno.local/sourcecode/projects/ERMO/repos/lib-ermo-authorization/code/browse/branch/master) -
   используется для вызова current, а также получения и изменения текущей ПО пользователя.
2. [@vtb-ermo/contracts](https://sfera.inno.local/sourcecode/projects/ERMO/repos/lib-ermo-federated-contracts/code/browse/branch/master) -
   библиотека интерфейсов и апи интеграции ЕРМ. Здесь же есть метод startTask(taskId) для запуска созданной задачи.
3. [@vtb-ermo/notifications](https://sfera.inno.local/sourcecode/projects/ERMO/repos/lib-ermo-notifications/code/browse/branch/master) -
   библиотека вызова toast-нотификации ЕРМ.
