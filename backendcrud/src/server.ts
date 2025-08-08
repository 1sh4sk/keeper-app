import express from 'express';
import 'dotenv/config';
import router from './routes/router';
import connectDB from './config/connection';

const app = express();
connectDB();
app.use(express.json());

app.use('/api/v1', router);

const port = process.env.PORT || 7000;
app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
