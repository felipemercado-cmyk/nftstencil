import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  if (req.method === 'POST') {
    const { email, password } of req.body;

    const usersFilePath = path.join(process.cwd(), 'patient-app', 'users.json');
    if (!fs.existsSync(usersFilePath)) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const fileContent = fs.readFileSync(usersFilePath, 'utf-8');
    const users = JSON.parse(fileContent);

    const user = users.find((user) => user.email === email && user.password === password);

    if (user) {
      res.status(200).json({ message: 'Login successful' });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
