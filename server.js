import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;
const dataDir = path.join(__dirname, 'data');
const databaseFile = path.join(dataDir, 'applications.json');

// Простое файловое хранилище заявок: не требует SQLite, Visual Studio или компиляции.
fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(databaseFile)) {
  fs.writeFileSync(databaseFile, JSON.stringify({ applications: [] }, null, 2), 'utf8');
}

function readApplications() {
  try {
    const parsed = JSON.parse(fs.readFileSync(databaseFile, 'utf8'));
    return Array.isArray(parsed.applications) ? parsed.applications : [];
  } catch {
    return [];
  }
}

function saveApplication(application) {
  const applications = readApplications();
  applications.push(application);
  const temporaryFile = `${databaseFile}.tmp`;
  fs.writeFileSync(temporaryFile, JSON.stringify({ applications }, null, 2), 'utf8');
  fs.renameSync(temporaryFile, databaseFile);
}

app.use(express.json());

const allowedCourses = ['Английский язык', 'Китайский язык', 'Итальянский язык', 'Испанский язык'];
const namePattern = /^[А-ЯЁа-яё]+(?: [А-ЯЁа-яё]+)*$/u;
const phonePattern = /^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.post('/api/applications', (req, res) => {
  const { fullName, phone, email, course, consent } = req.body ?? {};
  const errors = {};
  if (typeof fullName !== 'string' || !namePattern.test(fullName.trim())) errors.fullName = 'Введите ФИО кириллицей, используя только буквы и пробелы.';
  if (typeof phone !== 'string' || !phonePattern.test(phone.trim())) errors.phone = 'Введите телефон в формате +7(XXX)-XXX-XX-XX.';
  if (typeof email !== 'string' || !emailPattern.test(email.trim())) errors.email = 'Введите корректный адрес электронной почты.';
  if (!allowedCourses.includes(course)) errors.course = 'Выберите курс из списка.';
  if (consent !== true) errors.consent = 'Необходимо согласие на обработку персональных данных.';
  if (Object.keys(errors).length) return res.status(400).json({ message: 'Проверьте заполнение формы.', errors });

  const applications = readApplications();
  const applicationId = applications.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1;
  const application = {
    id: applicationId,
    full_name: fullName.trim(),
    phone: phone.trim(),
    email: email.trim(),
    course,
    consent: true,
    created_at: new Date().toISOString()
  };
  saveApplication(application);
  res.status(201).json({ message: 'Заявка успешно отправлена!', applicationId });
});

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));
app.get('*', (_req, res) => res.sendFile(path.join(distPath, 'index.html'), (err) => {
  if (err) res.status(404).send('Сначала выполните npm run build.');
}));
app.listen(PORT, () => console.log(`Языковой портал: http://localhost:${PORT}`));
