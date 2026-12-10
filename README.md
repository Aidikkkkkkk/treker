# О приложении

**Treker** — Android-приложение для учёта тренировок, отслеживания прогресса и ведения спортивной статистики.

## Возможности

- Сохранение и загрузка полной информации о тренировках.
- Возможность выбрать свою цветовую палитру интерфейса.

## Стек технологий

<div align="center">

![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

</div>

---

## Готовые сборки (по архитектурам процессора)

APK-файлы приложения **Treker**, под 4 архитектуры процессора.

<table>
  <tr>
    <td align="center" width="25%">
      <img src="https://img.shields.io/badge/CPU-arm64--v8a-2ea44f?style=for-the-badge&logo=arm&logoColor=white" alt="arm64-v8a" /><br/>
      <strong>Treker (ARM 64-bit)</strong><br/>
      <sub>Современные Android-смартфоны (большинство моделей с 2017 г.)</sub><br/><br/>
      <img src="https://img.shields.io/badge/APK-Скоро-lightgrey?style=flat-square&logo=android&logoColor=white" alt="APK скоро" />
    </td>
    <td align="center" width="25%">
      <img src="https://img.shields.io/badge/CPU-armeabi--v7a-0969da?style=for-the-badge&logo=arm&logoColor=white" alt="armeabi-v7a" /><br/>
      <strong>Treker (ARM 32-bit)</strong><br/>
      <sub>Старые или бюджетные 32-битные смартфоны</sub><br/><br/>
      <img src="https://img.shields.io/badge/APK-Скоро-lightgrey?style=flat-square&logo=android&logoColor=white" alt="APK скоро" />
    </td>
    <td align="center" width="25%">
      <img src="https://img.shields.io/badge/CPU-x86__64-bf8700?style=for-the-badge&logo=intel&logoColor=white" alt="x86_64" /><br/>
      <strong>Treker (x86 64-bit)</strong><br/>
      <sub>Android-эмуляторы на ПК и устройства на Intel / AMD 64-bit</sub><br/><br/>
      <img src="https://img.shields.io/badge/APK-Скоро-lightgrey?style=flat-square&logo=android&logoColor=white" alt="APK скоро" />
    </td>
    <td align="center" width="25%">
      <img src="https://img.shields.io/badge/CPU-x86-6e7681?style=for-the-badge&logo=intel&logoColor=white" alt="x86" /><br/>
      <strong>Treker (x86 32-bit)</strong><br/>
      <sub>Старые эмуляторы и планшеты на Intel / AMD 32-bit</sub><br/><br/>
      <img src="https://img.shields.io/badge/APK-Скоро-lightgrey?style=flat-square&logo=android&logoColor=white" alt="APK скоро" />
    </td>
  </tr>
</table>

---

## Разработка

Проект построен на **Expo (Managed / Prebuild workflow)** и **TypeScript**.

1. **Клонируйте репозиторий:**
   ```bash
   git clone [https://github.com/Aidikkkkkkk/treker.git](https://github.com/Aidikkkkkkk/treker.git)
   cd treker
   ```
2. **Установите зависимости:**
   ```bash
   npm install
   ```
3. **Запустите сервер разработки (режим отладки):**
   ```bash
   npx expo start
   ```
   - Отсканируйте QR-код в приложении **Expo Go** на смартфоне или нажмите `a` в терминале для запуска в Android-эмуляторе.
   - Изменения в `*.ts` и `*.tsx` файлах применяются автоматически через Fast Refresh.
