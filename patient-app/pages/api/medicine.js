import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  if (req.method === 'POST') {
    const { strain, quantity, format, effects } = req.body;

    const medicineFilePath = path.join(process.cwd(), 'patient-app', 'medicine.json');
    let medicine = [];
    if (fs.existsSync(medicineFilePath)) {
      const fileContent = fs.readFileSync(medicineFilePath, 'utf-8');
      medicine = JSON.parse(fileContent);
    }

    medicine.push({ strain, quantity, format, effects, date: new Date().toISOString() });

    fs.writeFileSync(medicineFilePath, JSON.stringify(medicine, null, 2));

    res.status(200).json({ message: 'Medicine tracked successfully' });
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
