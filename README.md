# Portfolio Contact Backend

A production-ready backend API for the portfolio contact form using Node.js, Express, Nodemailer, Google Sheets API, dotenv, CORS, Helmet, Morgan, and rate limiting.

## Features

- `POST /api/contact`
- Validate contact form data
- Store submissions in Google Sheets
- Send notification email to owner
- Send confirmation email to visitor
- Rate limiting to prevent spam
- Security headers with Helmet
- Request logging with Morgan
- JSON responses

## Project Structure

```
backend/
│
├── controllers
│   └── contactController.js
├── routes
│   └── contactRoutes.js
├── middleware
│   └── errorMiddleware.js
├── services
│   ├── emailService.js
│   └── googleSheetsService.js
├── config
├── utils
├── .env.example
├── app.js
├── server.js
└── package.json
```

## Installation

1. Clone or copy the `backend/` folder to your project.
2. Install dependencies:

```bash
cd backend
npm install
```

3. Create a `.env` file from the example:

```bash
cp .env.example .env
```

4. Add these values to `.env`:

```env
PORT=5000
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password-or-oauth-token
GOOGLE_SHEET_ID=your-google-sheet-id
GOOGLE_CLIENT_EMAIL=your-google-service-account-email@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

## Google Sheets Setup

1. Create a Google Sheet and note the sheet ID from the URL.
2. Create a Google Cloud service account with the `Google Sheets API` enabled.
3. Download the service account JSON and copy the `client_email` and `private_key` into `.env`.
4. Share the Google Sheet with the service account email.
5. Add sheet headers in the first row of `Sheet1`:

```
Date | First Name | Last Name | Email | Subject | Message | IP Address
```

## Start Server

```bash
npm run dev
```

or

```bash
npm start
```

## API

### POST /api/contact

Request body:

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "subject": "Hello",
  "message": "I would like to connect."
}
```

Success response:

```json
{
  "success": true,
  "message": "Message sent successfully."
}
```

Failure response:

```json
{
  "success": false,
  "message": "Something went wrong."
}
```

## Notes

- No MongoDB is used. Google Sheets acts as the database.
- Use a Gmail app password or OAuth-compatible credentials for `EMAIL_PASS`.
- Ensure the service account has access to the sheet.
