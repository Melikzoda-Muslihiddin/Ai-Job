# ТЕХНИЧЕСКОЕ ЗАДАНИЕ — FRONTEND
# Платформа AI-JOB

---

**Дата:** 29 апреля 2026 г.

---

## 1. ТЕХНОЛОГИЧЕСКИЙ СТЕК

| Технология | Версия | Для чего |
|-----------|--------|---------|
| React | 19.2.4 | Основной UI-фреймворк |
| Vite | 6.x | Сборщик (dev-server + build) |
| TypeScript | 5.x | Типизация |
| Tailwind CSS | 4.x | Стилизация |
| Framer Motion | 12.38.0 | Анимации |
| Jotai | 2.x | Глобальное состояние (атомы) |
| Axios | 1.15.0 | HTTP-клиент + все запросы к API |
| React Router | 7.x | Роутинг |
| shadcn/ui + Radix UI | — | Готовые UI-компоненты |
| lucide-react | 1.8.0 | Иконки |
| react-hook-form + Zod | 7.x / 4.x | Формы и валидация |
| react-i18next | 15.x | Мультиязычность (TJ / EN) |
| sonner | 2.0.7 | Toast-уведомления |

> **Темы (тёмная/светлая):** управляются вручную через Jotai-атом + CSS-переменные Tailwind. Отдельная библиотека не нужна.

---

## 2. АРХИТЕКТУРА FRONTEND

### Структура папок

```
src/
├── pages/             # Страницы — по одной на роут
├── components/
│   ├── auth/          # AuthGuard — защита роутов
│   ├── layout/        # Navbar, Footer, BottomNav
│   └── ui/            # Базовые компоненты (shadcn)
├── hooks/             # Все запросы к API (axios + useState/useEffect)
├── atoms/             # Глобальное состояние (Jotai-атомы)
├── lib/
│   ├── axios.ts       # Axios-экземпляр с interceptors
│   ├── api-helpers.ts # Утилиты для обработки ответов API
│   └── utils.ts       # cn() и прочее
├── providers/         # Обёртки провайдеров (JotaiProvider и т.д.)
├── router/            # Конфиг React Router
└── i18n/              # Конфиг react-i18next + переводы
    ├── index.ts       # Инициализация i18next
    └── locales/
        ├── en.json
        └── tj.json
```

---

### Как устроен каждый слой

#### `pages/`
Только вёрстка страниц. Никакой бизнес-логики — только вызов хуков и отображение данных.

```
pages/
├── auth/
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── ForgotPasswordPage.tsx
│   └── ResetPasswordPage.tsx
├── FeedPage.tsx
├── JobsPage.tsx
├── JobDetailPage.tsx
├── ProfilePage.tsx
├── OrganizationPage.tsx
├── OrganizationMinePage.tsx
├── MessagesPage.tsx
├── NotificationsPage.tsx
├── NetworkPage.tsx
├── AiPage.tsx
└── SettingsPage.tsx
```

---

#### `hooks/`
Весь код работы с API. Один файл на модуль. Каждый хук использует `useState` для хранения данных/ошибок/загрузки и `useEffect` для выполнения запросов. Мутации (POST/PUT/DELETE) — это просто async-функции, которые возвращаются из хука.

```
hooks/
├── useAuth.ts         # login, register, forgot/reset password
├── usePost.ts         # лента, создание, лайк, комментарии
├── useJob.ts          # вакансии, поиск, рекомендации
├── useApplication.ts  # отклики (отправить, отменить, статус)
├── useProfile.ts      # профиль, опыт, образование
├── useSkill.ts        # навыки пользователя
├── useLanguage.ts     # языки профиля
├── useOrganization.ts # организации
├── useMessage.ts      # мессенджер (polling)
├── useNotification.ts # уведомления
├── useNetwork.ts      # контакты, запросы
├── useAi.ts           # AI-запросы
└── useUpload.ts       # загрузка фото
```

**Паттерн для GET-запросов (загрузка данных):**
```ts
// hooks/useJob.ts
export function useJobs(params: JobParams) {
  const [jobs, setJobs]       = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    api.get('/Job/paged', { params })
      .then(res => setJobs(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [params]);

  return { jobs, loading, error };
}
```

**Паттерн для POST/PUT/DELETE (мутации):**
```ts
export function useApplyJob() {
  const [loading, setLoading] = useState(false);

  const applyJob = async (data: ApplicationData) => {
    setLoading(true);
    try {
      await api.post('/JobApplication', data);
      toast.success('Отклик отправлен');
    } catch (err) {
      toast.error('Ошибка при отклике');
    } finally {
      setLoading(false);
    }
  };

  return { applyJob, loading };
}
```

**Использование в компоненте:**
```tsx
// pages/JobsPage.tsx
const { jobs, loading, error } = useJobs({ page: 1 });
const { applyJob, loading: applying } = useApplyJob();
```

---

#### `atoms/`
Только то, что нужно глобально между страницами. Jotai работает с атомами — маленькими единицами состояния.

```
atoms/
├── authAtom.ts        # токен, данные пользователя (persistAtom → localStorage)
├── themeAtom.ts       # тёмная / светлая тема
└── uiAtom.ts          # открытые модальные окна (профиль, организация)
```

**Пример:**
```ts
// atoms/authAtom.ts
import { atomWithStorage } from 'jotai/utils';

export const tokenAtom = atomWithStorage<string | null>('token', null);
export const userAtom  = atomWithStorage<User | null>('user', null);

// Использование в компоненте:
const [token, setToken] = useAtom(tokenAtom);
```

> `atomWithStorage` из `jotai/utils` автоматически сохраняет значение в `localStorage`.

---

#### `lib/axios.ts`
Единственное место, где настроен HTTP-клиент. Все хуки импортируют `api` отсюда — нигде больше axios не создаётся.

```ts
// lib/axios.ts
import axios from 'axios';
import { getDefaultStore } from 'jotai';
import { tokenAtom, userAtom } from '../atoms/authAtom';

const store = getDefaultStore(); // доступ к Jotai-атомам вне компонентов

export const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// ─── REQUEST INTERCEPTOR ───────────────────────────────────────────────────
// Перед каждым запросом — автоматически добавляет Bearer токен
api.interceptors.request.use((config) => {
  const token = store.get(tokenAtom);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── RESPONSE INTERCEPTOR ─────────────────────────────────────────────────
// При ответе 401 — пробует обновить токен и повторить запрос
let isRefreshing = false;
let failedQueue: Array<{ resolve: Function; reject: Function }> = [];

api.interceptors.response.use(
  (response) => response, // 2xx — возвращаем как есть

  async (error) => {
    const original = error.config;

    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;

      if (isRefreshing) {
        // Другой запрос уже обновляет токен — ставим в очередь
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(() => api(original));
      }

      isRefreshing = true;
      try {
        const { data } = await axios.post('/api/Auth/refresh', {
          token: store.get(tokenAtom),
        });
        store.set(tokenAtom, data.token); // сохраняем новый токен в атом
        failedQueue.forEach(({ resolve }) => resolve());
        failedQueue = [];
        return api(original); // повторяем оригинальный запрос
      } catch {
        // Refresh провалился — разлогиниваем
        store.set(tokenAtom, null);
        store.set(userAtom, null);
        window.location.href = '/auth/login';
        return Promise.reject(error);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);
```

---

#### `i18n/`
Переводы на таджикский и английский через `react-i18next`.

```ts
// i18n/index.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import tj from './locales/tj.json';

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, tj: { translation: tj } },
  lng: localStorage.getItem('lang') || 'tj',
  fallbackLng: 'en',
});

// Использование в компоненте:
const { t, i18n } = useTranslation();
<h1>{t('jobs.title')}</h1>
<button onClick={() => i18n.changeLanguage('en')}>EN</button>
```

---

#### `router/`
Конфиг React Router с защитой роутов через `AuthGuard`.

```tsx
// router/index.tsx
<Routes>
  <Route path="/auth/login"    element={<LoginPage />} />
  <Route path="/auth/register" element={<RegisterPage />} />
  <Route path="/reset-password" element={<ResetPasswordPage />} />

  <Route element={<AuthGuard />}>          {/* ← проверяет токен */}
    <Route path="/"                element={<FeedPage />} />
    <Route path="/jobs"            element={<JobsPage />} />
    <Route path="/jobs/:id"        element={<JobDetailPage />} />
    <Route path="/profile/:id"     element={<ProfilePage />} />
    <Route path="/organization"    element={<OrganizationPage />} />
    <Route path="/organization/:id" element={<OrganizationDetailPage />} />
    <Route path="/messages"        element={<MessagesPage />} />
    <Route path="/notifications"   element={<NotificationsPage />} />
    <Route path="/network"         element={<NetworkPage />} />
    <Route path="/ai"              element={<AiPage />} />
    <Route path="/settings"        element={<SettingsPage />} />

    {/* Только для роли Organization */}
    <Route element={<RoleGuard role="Organization" />}>
      <Route path="/organization/mine"       element={<OrganizationMinePage />} />
      <Route path="/applications/received"   element={<ReceivedApplicationsPage />} />
    </Route>
  </Route>
</Routes>
```

---

### Поток данных (простыми словами)

```
Пользователь открывает страницу
    └── page.tsx вызывает хук (например useJobs())
            └── хук делает запрос через axios
                    └── axios читает токен из Jotai-атома
                            └── добавляет заголовок Authorization
                                    └── отправляет запрос на /api/*
                                            └── Vite proxy → бэкенд :3001
```

---

### Роли пользователей

| Роль | Что видит дополнительно |
|------|------------------------|
| `Candidate` | Поиск работы, отклики, свой профиль |
| `Organization` | Страница своей организации, входящие отклики |
| `Admin` | Полный доступ |

`AuthGuard` проверяет наличие токена. `RoleGuard` дополнительно проверяет роль из `userAtom`.

---

### Среда

```
.env:
  VITE_API_URL=http://localhost:3001

vite.config.ts:
  server.proxy['/api'] → http://localhost:3001

Запуск:
  npm run dev    →  http://localhost:5173
```

---

## 3. СТРАНИЦЫ И API

> **Base URL всех запросов:** `/api` (проксируется через Vite на бэкенд)
> **Авторизация:** Bearer токен — добавляется автоматически через axios interceptor

---

### `/auth/login` — Вход

| Метод | URL | Тело |
|-------|-----|------|
| POST | `/Auth/login` | `{ email, password }` |

Ответ: `{ token, refreshToken }` → декодировать JWT → сохранить в `tokenAtom` / `userAtom`.

---

### `/auth/register` — Регистрация

| Метод | URL | Тело |
|-------|-----|------|
| POST | `/Auth/register` | `{ fullName, email, password, role }` |

---

### `/auth/forgot-password` — Забыл пароль

| Метод | URL | Тело |
|-------|-----|------|
| POST | `/Auth/forgot-password` | `{ email }` |

---

### Токен (Auth — служебные эндпоинты)

> Вызываются напрямую из `lib/axios.ts` (interceptor), а не из компонентов или страниц.

| Метод | URL | Тело | Описание |
|-------|-----|------|---------|
| POST | `/Auth/refresh` | `{ token }` | Обновление access-токена по refresh-токену |
| POST | `/Auth/logout` | — | Выход: инвалидация токена на сервере |

---

### `/reset-password` — Сброс пароля ⚠️ **(страница ещё не создана)**

| Метод | URL | Тело |
|-------|-----|------|
| POST | `/Auth/reset-password` | `{ token, newPassword }` |

`token` берётся из URL-параметра `?token=...` через `useSearchParams()`

---

### `/` — Лента (Feed)

| Метод | URL | Описание |
|-------|-----|---------|
| GET | `/Post/feed` | Загрузить персонализированную ленту постов |
| GET | `/Post` | Получить список всех существующих постов |
| GET | `/Post/:id` | Получить конкретный пост по ID |
| POST | `/Post` | Создать пост |
| PUT | `/Post/:id` | Редактировать пост |
| DELETE | `/Post/:id` | Удалить пост |
| POST | `/Post/:id/like` | Лайк (toggle) |
| POST | `/Post/:id/repost` | Репост |
| GET | `/Post/:id/comments` | Комментарии к посту |
| POST | `/Post/:id/comments` | Добавить комментарий |
| DELETE | `/Post/:id/comments/:commentId` | Удалить комментарий |
| POST | `/Upload/photo` | Загрузить изображение (FormData) |

---

### `/jobs` — Вакансии

| Метод | URL | Описание |
|-------|-----|---------|
| GET | `/Job` | Получить сырой список всех вакансий без пагинации |
| GET | `/Job/paged` | Список вакансий с пагинацией |
| GET | `/Job/search` | Поиск по названию / локации |
| GET | `/JobMatching/recommended-jobs/:userId` | Рекомендованные ИИ |
| GET | `/JobApplication/by-user/:userId` | Мои отклики |
| POST | `/JobApplication` | Откликнуться на вакансию |
| DELETE | `/JobApplication/:id` | Отменить отклик |

---

### `/jobs/:id` — Детали вакансии

| Метод | URL | Описание |
|-------|-----|---------|
| GET | `/Job/:id` | Данные вакансии |
| GET | `/JobMatching/match-explanation/:userId/:jobId` | ИИ-объяснение совпадения |
| POST | `/JobApplication` | Откликнуться |

---

### `/applications/received` — Входящие отклики *(только Organization)*

| Метод | URL | Описание |
|-------|-----|---------|
| GET | `/JobApplication/by-job/:jobId` | Отклики на вакансию |
| PATCH | `/JobApplication/:id/status` | Изменить статус отклика |

---

### `/profile/:id` — Профиль пользователя

| Метод | URL | Описание |
|-------|-----|---------|
| GET | `/Profile/by-user/:userId` | Данные профиля |
| POST | `/Profile` | Создать профиль |
| PUT | `/Profile/:id` | Редактировать профиль |
| GET | `/UserExperience/by-user/:userId` | Опыт работы |
| POST | `/UserExperience` | Добавить опыт |
| PUT | `/UserExperience/:id` | Редактировать опыт |
| DELETE | `/UserExperience/:id` | Удалить опыт |
| GET | `/UserEducation/by-user/:userId` | Образование |
| POST | `/UserEducation` | Добавить образование |
| PUT | `/UserEducation/:id` | Редактировать |
| DELETE | `/UserEducation/:id` | Удалить |
| GET | `/Skill` | Справочник навыков |
| GET | `/Skill/search` | Поиск навыка |
| GET | `/UserSkill/by-user/:userId` | Навыки пользователя |
| POST | `/UserSkill` | Добавить навык |
| DELETE | `/UserSkill/user/:userId/skill/:skillId` | Удалить навык |
| GET | `/Language` | Справочник языков |
| GET | `/ProfileLanguage/by-profile/:profileId` | Языки профиля |
| POST | `/ProfileLanguage` | Добавить язык |
| PUT | `/ProfileLanguage/:id` | Редактировать |
| DELETE | `/ProfileLanguage/:id` | Удалить |
| POST | `/Upload/photo` | Загрузить аватар/баннер |

---

### `/organization` — Каталог организаций

| Метод | URL | Описание |
|-------|-----|---------|
| GET | `/Organization` | Список всех организаций |

---

### `/organization/:id` — Страница организации

| Метод | URL | Описание |
|-------|-----|---------|
| GET | `/Organization/:id` | Данные организации |
| GET | `/Job/by-organization/:orgId` | Вакансии организации |
| GET | `/OrganizationMember/by-organization/:orgId` | Члены организации |

---

### `/organization/mine` — Моя организация *(только Organization)*

| Метод | URL | Описание |
|-------|-----|---------|
| GET | `/Organization/mine` | Данные своей организации |
| POST | `/Organization` | Создать организацию |
| PUT | `/Organization/:id` | Редактировать |
| POST | `/Job` | Добавить вакансию |
| PUT | `/Job/:id` | Редактировать вакансию |
| DELETE | `/Job/:id` | Удалить вакансию |
| POST | `/Post` | Опубликовать пост от организации |

---

### `/messages` — Мессенджер

| Метод | URL | Описание |
|-------|-----|---------|
| GET | `/Conversation` | Список диалогов (polling каждые 8 сек) |
| POST | `/Conversation` | Создать новый диалог |
| DELETE | `/Conversation/:id` | Удалить диалог |
| GET | `/Message/by-conversation/:id` | Сообщения диалога (polling каждые 4 сек) |
| POST | `/Message` | Отправить сообщение |
| DELETE | `/Message/:id` | Удалить сообщение |
| GET | `/User/directory` | Поиск пользователей для нового диалога |

---

### `/notifications` — Уведомления

| Метод | URL | Описание |
|-------|-----|---------|
| GET | `/Notification/paged` | Список уведомлений с пагинацией |
| GET | `/Notification/by-user/:userId` | Все уведомления пользователя без пагинации |
| PATCH | `/Notification/:id/read` | Прочитать одно |
| POST | `/Notification/read-all` | Прочитать все |
| DELETE | `/Notification/:id` | Удалить |

---

### Пользователь (User)

| Метод | URL | Описание |
|-------|-----|---------|
| GET | `/User/{id}` | Получить данные пользователя по ID |
| PATCH | `/User/{id}` | Обновить данные пользователя |

---

### `/network` — Контакты

| Метод | URL | Описание |
|-------|-----|---------|
| GET | `/Connection/all` | Список абсолютно всех связей в системе |
| GET | `/Connection/my` | Мои контакты |
| GET | `/Connection/pending` | Входящие запросы |
| GET | `/User/directory` | Все пользователи (для поиска) |
| POST | `/Connection/send/{addresseeId}` | Отправить запрос на добавление в контакты |
| PUT | `/Connection/:id/respond` | Принять / отклонить |
| DELETE | `/Connection/:id` | Удалить контакт |

---

### `/ai` — ИИ-помощник

| Метод | URL | Тело | Описание |
|-------|-----|------|---------|
| POST | `/Ai/ask` | `{ question }` | Свободный вопрос |
| POST | `/Ai/analyze-cv` | `{ cvText }` | Анализ резюме |
| GET | `/Ai/skill-gap/:userId/:jobId` | — | Пробел в навыках |
| POST | `/Ai/improve-job` | `{ description }` | Улучшить описание вакансии |
| POST | `/Ai/draft-cover-letter` | `{ jobId, userId }` | Сопроводительное письмо |
| POST | `/Ai/draft-message` | `{ toUserId, context }` | Черновик сообщения |

---

### `/settings` — Настройки

Запросы к API не нужны. Только:
- Переключение темы (тёмная/светлая) через `themeAtom` + CSS-переменные
- Смена языка (TJ/EN) через `i18n.changeLanguage()` + запись в `localStorage`

---

## 4. ОБЯЗАТЕЛЬНЫЕ ПРАВИЛА

```
✅ Все страницы — в src/pages/
✅ Роутинг — React Router (src/router/)
✅ Все API-запросы — только через хуки в src/hooks/
✅ Глобальное состояние — только Jotai (src/atoms/)
✅ Стилизация — только Tailwind CSS
✅ Формы — react-hook-form + Zod
✅ Иконки — только lucide-react
✅ Toast — только sonner
✅ Анимации — Framer Motion
✅ i18n — react-i18next (файлы переводов в src/i18n/locales/)
✅ Дизайн — glassmorphism, градиенты, hover-эффекты (premium стиль)
```

```
❌ Нельзя делать fetch() или axios напрямую в компонентах
❌ Нельзя хранить токен в cookie или sessionStorage
❌ Нельзя использовать другие UI-библиотеки (MUI, Ant Design и т.д.)
❌ Нельзя использовать другие менеджеры состояния (Redux, Zustand и т.д.)
```
