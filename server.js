// VELORA serveri. Ishga tushirish: npm run dev  (yoki npm start)
require("dotenv").config();
const http = require("http");

const app = require("./app"); // app.js faylini import qilamiz
const server = http.createServer(app); // express appni http serverga ulaydi
server.requestTimeout = 10 * 60 * 1000; // AI rasm chizishi bir necha daqiqa olishi mumkin

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`VELORA serveri ishlayapti: http://localhost:${PORT}`);
});
