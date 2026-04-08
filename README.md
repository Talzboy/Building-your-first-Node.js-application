# Building Your First Node.js Application

This project demonstrates three kinds of modules in Node.js:
- Built-in modules (`fs`)
- Local modules (`./reportGenerator`)
- Third-party modules (`nodemailer`)

## Prerequisites

- Node.js installed
- npm installed

## Install dependencies

```bash
npm install
```

This project uses:
- `nodemailer` for sending email
- `dotenv` for loading environment variables from a `.env` file

## Task 1: Built-in module (`fs`)

Files used:
- `message.txt`
- `readFile.js`

What it does:
- Reads text from `message.txt` with `fs.readFileSync()`
- Prints the content to the console

Run:

```bash
node readFile.js
```

Expected output:

```text
Hello from the file system module!
```

## Task 2: Local module (`reportGenerator`)

Files used:
- `reportGenerator.js`
- `main.js`

What it does:
- Exports `generateReport(name, scores)` from `reportGenerator.js`
- Computes average score
- Sets pass/fail status (`Pass` if average >= 10)
- Returns a formatted report string
- `main.js` imports and prints the report

Run:

```bash
node main.js
```

Example output:

```text
--- Student Report ---
Name: Alice
Scores: 12, 9, 14, 11
Average: 11.50
Status: Pass
```

## Task 3: Third-party module (`nodemailer`)

Files used:
- `emailSender.js`
- `.env.example`

### Step 1: Create your environment file

Create a `.env` file in the project root (you can copy `.env.example`) and fill in your values:

```env
GMAIL_USER=youremail@gmail.com
GMAIL_APP_PASSWORD=your-16-char-app-password
EMAIL_TO=recipient@example.com
```

Notes:
- Use a Gmail App Password (not your normal Gmail password).
- `EMAIL_TO` is optional. If omitted, the script sends to `GMAIL_USER`.

### Step 2: Run the email script

```bash
node emailSender.js
```

On success, you should see:

```text
Email sent successfully!
```

If credentials are missing, the script prints setup instructions.

## Useful npm commands

```bash
npm install
node readFile.js
node main.js
node emailSender.js
```
