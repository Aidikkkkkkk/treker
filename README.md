# О приложении

**Treker** — Android-приложение для учёта тренировок, отслеживания прогресса и ведения спортивной статистики.

## Возможности

- Сохранение и загрузка полной информации о тренировках.
- Возможность выбрать свою цветовую палитру интерфейса.
- Просмотр графиков максимальных весов в каталоге упражнений

## Стек технологий

<div align="center">

![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

</div>

---

## Готовые сборки приложения

### Для того, что-бы понять какое приложение устанавливать, установите программу **CPU-Z** вкладка **System** и посмотрите архитектуру процессора

APK-файлы приложения **Treker**

<table>
  <tr>
    <td align="center" width="25%">
      <img src="https://img.shields.io/badge/CPU-arm64--v8a-2ea44f?style=for-the-badge&logo=arm&logoColor=white" alt="arm64-v8a" /><br/>
      <strong>Treker (ARM 64-bit)</strong><br/>
      <sub>Смартфоны на базе 64-битной архитектуры процессора</sub><br/><br/>
      <a href="https://github.com/Aidikkkkkkk/treker.git/releases/download/latest/treker-arm64-v8a.apk" download>Скачать Treker ARM-64</a>
    </td>
    <td align="center" width="25%">
      <img src="https://img.shields.io/badge/CPU-armeabi--v7a-0969da?style=for-the-badge&logo=arm&logoColor=white" alt="armeabi-v7a" /><br>
      <strong>Treker (ARM 32-bit)</strong><br/>
      <sub>Смартфоны на базе 32-битной архитектуры процессора</sub><br/><br/>
      <a href="https://github.com/Aidikkkkkkk/treker.git/releases/download/latest/treker-armeabi-v7a.apk" download>Скачать Treker ARM-32</a>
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
   - Установите приложение **Expo Go** на смартфон, отсканируйте QR-код или нажмите `a` в терминале для запуска в Android-эмуляторе.
4. **Для сборки приложения установите Anroid Studio или возьмите за основу Dockerfile в корне проекта**
