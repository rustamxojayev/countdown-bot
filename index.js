const TelegramBot = require("node-telegram-bot-api");
const cron = require("node-cron");
const dayjs = require("dayjs");

const token = "8752367012:AAHqeQaYtbZg_Uhbkza-qN0qfDok7UxBs7M";
const chatId = "-1002395302793";

const bot = new TelegramBot(token);

const targetDate = dayjs("2026-05-25");

cron.schedule("0 0 * * *", () =>  {
  const now = dayjs().startOf("day");
  const target = targetDate.startOf("day");
  const daysLeft = target.diff(now, "day");

  let message;

  if (daysLeft > 0) {
    message = `📅 Bizning hikoyamiz tugallanishiga ${daysLeft} kun qoldi...`;
  } else if (daysLeft === 0) {
    message = `🎉 Bugun 25-may!`;
  } else {
    message = `✅ 25-may o'tib ketdi`;
  }

  bot.sendMessage(chatId, message);

}, {
  timezone: "Asia/Tashkent"
});

console.log("Bot ishlayapti...");