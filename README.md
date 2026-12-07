# Contacts API

API to create, list, update and delete contacts, built with Node.js, Express and MySQL.

## Requirements

- Node.js 18+
- MySQL

## Running the project

Install the dependencies:

```bash
npm install
```

Create the database and the table:

```bash
mysql -u root -p < database/schema.sql
```

Create a `.env` file in the project root. The `.env.example` file is just an example, so copy it and change the values to your MySQL credentials:

```bash
cp .env.example .env
```

Start the server:

```bash
npm start
```

The API runs on `http://localhost:3000`.

## Routes

| Method | Route           | Description          |
| ------ | --------------- | -------------------- |
| POST   | `/contatos`     | Create a contact     |
| GET    | `/contatos`     | List all contacts    |
| PATCH  | `/contatos/:id` | Update a contact     |
| DELETE | `/contatos/:id` | Delete a contact     |

Request body for `POST` and `PATCH`:

```json
{
  "nome": "João Silva",
  "telefone": "(11) 98765-4321"
}
```

On `PATCH` you can send only the field you want to change. `DELETE` returns `204` with an empty body.

## Validation

- `nome`: at least two words, each one with at least 3 letters.
- `telefone`: between 10 and 13 digits. Formatting like `(11) 98765-4321` or `+55 11 98765-4321` is accepted.

Invalid data returns `400` with the list of errors:

```json
{
  "errors": ["nome must have at least two words with at least 3 letters each"]
}
```
