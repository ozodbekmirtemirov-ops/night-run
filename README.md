# Night Run: Drift Culture

3D-игра про дрифт и гонки по ночному городу. Работает в браузере на компьютере и телефоне.

**Играть онлайн:** https://ozodbekmirtemirov-ops.github.io/night-run/

## Скачать и играть без сайта

Скачайте файл `night-run-offline.html` и откройте его двойным щелчком. Вся игра внутри одного файла.

## Управление

| Действие | Клавиши |
| --- | --- |
| Газ, тормоз | W, S или ↑, ↓ |
| Руль | A, D или ←, → |
| Дрифт (ручник) | Пробел |
| Нитро | Shift |
| Камера | C |
| Вернуть машину на дорогу | R |
| Повтор | V |
| Пауза | Esc |

На телефоне руль под левым пальцем, справа кнопки Drift, Brake и Nitro.

## Что где лежит

- `js/physics.js`: физика и дрифт
- `js/map.js`: дороги и трассы
- `js/city.js`, `js/districts.js`, `js/facade.js`: город
- `js/car.js`, `js/cars-data.js`: машины
- `js/render.js`: свет, отражения, качество
- `js/game.js`, `js/ui.js`, `js/hud.js`: режимы, меню, экран

Используется библиотека [Three.js](https://threejs.org) (лицензия MIT, `lib/three-LICENSE.txt`).

By Mirtemirov Ozodbek
