import { createApp } from 'vue'
import { createPinia } from 'pinia'
import posthog from 'posthog-js' // Імпортуємо PostHog [cite: 494]
import * as Sentry from "@sentry/vue"; // Імпортуємо SDK Sentry [cite: 75]
import App from './App.vue'

import './index.css'

// Ініціалізація з твоїм API Key та Host [cite: 495, 496]
posthog.init('phc_zpLCfFFds9J4kTQBZmhUewNUda9RAi8KaWKX9EjTx22N', {
  api_host: 'https://eu.i.posthog.com', // Тепер дані йдуть через сервер
  ui_host: 'https://eu.posthog.com',
  person_profiles: 'always'
})

const app = createApp(App)

// Додаємо ініціалізацію Sentry [cite: 76, 112]
Sentry.init({
  app,
  // Твій персональний DSN ключ [cite: 71, 79]
  dsn: "https://0b20ff1946b8a746430f4b376f226304@o4512621854851072.ingest.de.sentry.io/4512621866778704",
  
  integrations: [
    Sentry.browserTracingIntegration(), // Відстеження продуктивності [cite: 82, 345]
    Sentry.replayIntegration(),        // Запис сесій користувача [cite: 83]
  ],

  // Tracing: Записувати 100% транзакцій для лабораторної роботи [cite: 84, 86]
  tracesSampleRate: 1.0,

  // Важливо для звіту: вказуємо середовище [cite: 87, 88]
  environment: "development",

  // Дозволяє збирати IP та дані для аналізу (PII)
  sendDefaultPii: true,
});

// Додаємо ідентифікацію користувача для Кроку 3
Sentry.setUser({
  id: "6-semester-student", // твій унікальний ID
  email: "mykola.tantala.pp.2023@lpnu.ua", // твій email для звіту
  username: "mykolatantalapp2023-blip"     // твоє ім'я/нікнейм
});

app.use(createPinia())

app.mount('#app')
