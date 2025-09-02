# URL Shortening Service

A simple REST API service for shortening URLs built with Node.js, Express, and Prisma ORM with MySQL database.

## Features

- Shorten long URLs into 5-character hash codes
- Retrieve original URLs using short codes
- CRUD operations for URL management
- MySQL database integration with Prisma ORM
- Automatic duplicate URL handling

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your database connection in `.env` file
4. Run Prisma migrations:
   ```bash
   npx prisma migrate dev
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```

The server will run on `http://localhost:5000`

## API Endpoints

### 1. Get All Shortened URLs
- **Method:** `GET`
- **Endpoint:** `/shorten`
- **Description:** Retrieve all shortened URLs from the database

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "url": "https://example.com",
      "shortCode": "a1b2c",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

### 2. Get URL by Short Code
- **Method:** `GET`
- **Endpoint:** `/shorten/:shortCode`
- **Description:** Retrieve the original URL using its short code

**Example:** `GET /shorten/a1b2c`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "url": "https://example.com",
    "shortCode": "a1b2c",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### 3. Create Shortened URL
- **Method:** `POST`
- **Endpoint:** `/shorten`
- **Description:** Create a new shortened URL

**Request Body:**
```json
{
  "url": "https://example.com"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "url": "https://example.com",
    "shortCode": "a1b2c",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### 4. Update Shortened URL
- **Method:** `PUT`
- **Endpoint:** `/shorten/:shortCode`
- **Description:** Update an existing shortened URL

**Example:** `PUT /shorten/a1b2c`

**Request Body:**
```json
{
  "url": "https://newexample.com"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "url": "https://newexample.com",
    "shortCode": "x9y8z",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T12:00:00.000Z"
  }
}
```

### 5. Delete Shortened URL
- **Method:** `DELETE`
- **Endpoint:** `/shorten/:shortCode`
- **Description:** Delete a shortened URL

**Example:** `DELETE /shorten/a1b2c`

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "URL deleted"
  }
}
```

## Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error description"
}
```

Common HTTP status codes:
- `400` - Bad Request (missing required fields)
- `404` - Not Found (URL not found)
- `409` - Conflict (URL or short code already exists)
- `500` - Internal Server Error

## Database Schema

The application uses a single `Urls` table with the following structure:

- `id` - Auto-incrementing primary key
- `url` - Original URL (unique)
- `shortCode` - Generated 5-character hash (unique)
- `createdAt` - Timestamp when URL was created
- `updatedAt` - Timestamp when URL was last updated

## Technologies Used

- Node.js
- Express.js
- Prisma ORM
- MySQL
- CORS middleware
- Crypto (for hash generation)


## Project URL

[https://roadmap.sh/projects/url-shortening-service](https://roadmap.sh/projects/url-shortening-service)