export const env = {
  // Без импорта process: иначе Next не подставит значение в клиентский бандл.
  // eslint-disable-next-line node/prefer-global/process
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api",
};
