const app = require('./app');
const { connectMongo } = require('./models/nosql');
const { connectSql } = require('./models/sql');

const PORT = process.env.PORT || 3000;

const start = async () => {
  await connectMongo();
  await connectSql();
  app.listen(PORT, () => {
    console.log(`API rodando na porta ${PORT}`);
  });
};

start().catch((error) => {
  console.error('Erro ao inicializar a aplicação:', error);
  process.exit(1);
});
