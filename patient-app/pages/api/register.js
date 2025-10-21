import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  if (req.method === 'POST') {
    const { username, email, password } = req.body;

    const usersFilePath = path.join(process.cwd(), 'patient-app', 'users.json');
    let users = [];
    if (fs.existsSync(usersFilePath)) {
      const fileContent = fs.readFileSync(usersFilePath, 'utf-8');
      users = JSON.parse(fileContent);
    }

    users.push({ username, email, password });

    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));

    res.status(200).json({ message: 'User registered successfully' });
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
