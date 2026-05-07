import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Hello, World!' });
});

app.get('/users', (req, res) => {
  res.status(200).json({
    data: {
      infos: {
        users: [
          {
            name: 'John Doe',
            email: 'john.doe@example.com'
          },
          {
            name: 'Jane Smith',
            email: 'jane.smith@example.com'
          }
        ]
      }
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});