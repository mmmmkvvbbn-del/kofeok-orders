
const express = require("express");
const cors = require("cors");
const TelegramBot = require("node-telegram-bot-api");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const bot = new TelegramBot(process.env.BOT_TOKEN);
const CHAT_ID = process.env.CHAT_ID;

app.post("/order", async (req, res) => {
  try {
    const { name, phone, address, items, total } = req.body;

    if (!name || !phone || !address || !items || !total) {
      return res.status(400).json({
        error: "Заполните все поля заказа"
      });
    }

    const message =
      "☕ НОВЫЙ ЗАКАЗ — КОФЕОК\n\n" +
      "👤 Имя: " + name + "\n" +
      "📞 Телефон: " + phone + "\n" +
      "📍 Адрес: " + address + "\n\n" +
      "🛒 Заказ:\n" + items + "\n\n" +
      "💰 Итого: " + total + " руб.";

    await bot.sendMessage(CHAT_ID, message);

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Не удалось отправить заказ"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Сервер КОФЕОК запущен на порту " + PORT);
});
