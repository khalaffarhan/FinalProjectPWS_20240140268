const app = require('./app');

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 Resep Nusantara API berjalan di http://localhost:${PORT}`);
});
