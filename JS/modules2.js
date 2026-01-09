export async function waitForSuccess(
  task = () => new Promise((resolve, reject) => {
    const success = Math.random() > 0.5; // 50% шанс успеха
    setTimeout(() => {
      if (success) {
        console.log("✅ Успешно!!!");
        resolve("Операция завершена успешно");
      } else {
        console.log("❌ Ошибка!");
        reject("Сервер недоступен");
      }
    }, 1000);
  }),
  attempts = 3,
  delay = 1000
) {
  for (let i = 1; i <= attempts; i++) {
    try {
      const result = await task(); // пытаемся выполнить задачу
      console.log("📦 Результат:", result);
      return result;
    } catch (error) {
      console.warn(`⚠️ Попытка #${i} не удалась: ${error}`);

      if (i < attempts) {
        console.log(`⏳ Повтор через ${delay} мс...\n`);
        await new Promise(res => setTimeout(res, delay)); // ждём перед новой попыткой
      } else {
        throw new Error("❌ Все попытки исчерпаны!");
      }
    }
  }
}
