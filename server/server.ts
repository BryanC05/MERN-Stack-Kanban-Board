import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import boardRoutes from './routes/boardRoutes.ts';

const app = express();
app.use(cors());
app.use(express.json());
const PORT = 5000;

mongoose.connect('mongodb+srv://bryanchan505_db_user:faQTxxP498gT625@cluster0.fcg0tck.mongodb.net/?appName=Cluster0')
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log(err));

app.use('/api/boards', boardRoutes); 

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});