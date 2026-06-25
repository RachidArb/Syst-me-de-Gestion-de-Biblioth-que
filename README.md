# Library Manager

**Library Manager** is a full-stack web application for managing a library's book inventory, client reservations, and user administration. Built with Laravel 12 (API backend) and React 19 (SPA frontend).

## Features

### Admin Panel
- **Dashboard** — central hub with quick links to all management sections
- **Books CRUD** — add, edit, view, and delete books (title, author, ISBN, quantity, price per day, cover image)
- **Reservations Management** — view and manage all client reservations
- **Users Management** — list and manage registered clients

### Client Area
- **Browse Books** — view available books and their details
- **Make Reservations** — reserve books for a date range with automatic price calculation
- **My Reservations** — view personal reservation history

### Technical Highlights
- RESTful API with Laravel Sanctum authentication (cookie-based SPA auth)
- Role-based access control (admin / client)
- Reactive UI with loading skeletons, confirmation modals, and toast alerts
- MySQL database with migrations and seeders

## Tech Stack

| Layer        | Technology                                |
| ------------ | ----------------------------------------- |
| **Backend**  | PHP 8.2+, Laravel 12, Sanctum             |
| **Frontend** | React 19, React Router 7, Vite 8, Axios   |
| **Database** | MySQL                                     |
| **Auth**     | Laravel Sanctum (SPA cookie-based)        |

## Prerequisites

- PHP 8.2 or higher
- Composer 2.x
- Node.js 20+ and npm
- MySQL 8.0+
- A local development server (Laravel Valet, Herd, or `php artisan serve`)

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/library-manager.git
cd library-manager
```

### 2. Backend setup

```bash
cd LIBRARY-BACKEND
composer install
cp .env.example .env
php artisan key:generate
```

Edit `.env` and configure your database connection:

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=LIBRARY_DB
DB_USERNAME=root
DB_PASSWORD=
```

Run migrations and seeders:

```bash
php artisan migrate --seed
```

### 3. Frontend setup

```bash
cd ../LIBRARY-FRONTEND
npm install
```

### 4. Start the development servers

From the backend directory:

```bash
php artisan serve
```

From the frontend directory (in a separate terminal):

```bash
npm run dev
```

The frontend runs on `http://localhost:3000` and the API on `http://localhost:8000`.

## Default Users

After running seeders, the following accounts are available:

| Role    | Email                 | Password      |
| ------- | --------------------- | ------------- |
| Admin   | `admin@library.test`  | `password`    |
| Client  | `client@library.test` | `password`    |

(Adjust these credentials in your `DatabaseSeeder.php` if needed.)

## Project Structure

```
projet/
├── LIBRARY-BACKEND/          # Laravel API
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   ├── API/      # BookController, ReservationController, UserController
│   │   │   │   └── Auth/     # Authentication controllers
│   │   │   └── Requests/     # Form request validation
│   │   ├── Models/           # Book, Reservation, User
│   │   └── Providers/        # Service providers
│   ├── config/               # Application configuration
│   ├── database/
│   │   ├── migrations/       # Database schema migrations
│   │   └── seeders/          # Database seeders
│   ├── routes/
│   │   ├── api.php           # API routes (books, reservations, clients)
│   │   └── auth.php          # Authentication routes (login, register, logout)
│   └── .env                  # Environment configuration
│
└── LIBRARY-FRONTEND/         # React SPA
    └── src/
        ├── api/
        │   └── axios.js      # Axios instance with base URL and credentials
        ├── components/       # Reusable UI components
        │   ├── AlertMessage.jsx
        │   ├── BookForm.jsx
        │   ├── ConfirmModal.jsx
        │   ├── Loader.jsx
        │   ├── Navbar.jsx
        │   ├── ReservationForm.jsx
        │   ├── SkeletonCard.jsx
        │   ├── SkeletonForm.jsx
        │   ├── SkeletonTable.jsx
        │   └── UserForm.jsx
        ├── pages/
        │   ├── admin/
        │   │   ├── BooksPage.jsx
        │   │   ├── DashboardPage.jsx
        │   │   ├── ReservationsPage.jsx
        │   │   └── UsersPage.jsx
        │   ├── client/
        │   │   ├── ClientBooksPage.jsx
        │   │   └── MyReservationsPage.jsx
        │   ├── HomePage.jsx
        │   ├── LoginPage.jsx
        │   └── RegisterPage.jsx
        └── router/
            └── AppRouter.jsx  # Route definitions with role-based protection

```

## API Endpoints

All API routes are protected by Sanctum authentication unless noted.

| Method | Endpoint                  | Description          | Auth     |
| ------ | ------------------------- | -------------------- | -------- |
| POST   | `/api/register`           | Register a new user  | Guest    |
| POST   | `/api/login`              | Log in               | Guest    |
| POST   | `/api/logout`             | Log out              | Required |
| GET    | `/api/books`              | List all books       | Required |
| POST   | `/api/books`              | Create a book        | Required |
| GET    | `/api/books/{id}`         | Get a single book    | Required |
| PUT    | `/api/books/{id}`         | Update a book        | Required |
| DELETE | `/api/books/{id}`         | Delete a book        | Required |
| GET    | `/api/reservations`       | List all reservations| Required |
| POST   | `/api/reservations`       | Create a reservation | Required |
| GET    | `/api/reservations/{id}`  | Get a reservation    | Required |
| PUT    | `/api/reservations/{id}`  | Update a reservation | Required |
| DELETE | `/api/reservations/{id}`  | Delete a reservation | Required |
| GET    | `/api/clients`            | List all clients     | Required |
| POST   | `/api/clients`            | Create a client      | Required |
| GET    | `/api/clients/{id}`       | Get a client         | Required |
| PUT    | `/api/clients/{id}`       | Update a client      | Required |
| DELETE | `/api/clients/{id}`       | Delete a client      | Required |
| GET    | `/api/user`               | Get authenticated user | Required |

## Database Schema

### `users`
| Column              | Type        | Notes                  |
| ------------------- | ----------- | ---------------------- |
| id                  | bigint (PK) | Auto-increment         |
| name                | string      |                        |
| email               | string      | Unique                 |
| email_verified_at   | timestamp   | Nullable               |
| password            | string      | Hashed                 |
| role                | string      | `admin` or `client`    |
| remember_token      | string      | Nullable               |
| created_at / updated_at | timestamp |                        |

### `books`
| Column              | Type          | Notes                  |
| ------------------- | ------------- | ---------------------- |
| id                  | bigint (PK)   | Auto-increment         |
| ISBN                | string        | Unique                 |
| title               | string        |                        |
| author              | string        |                        |
| quantity            | integer       | Default: 1             |
| price_per_day       | decimal(8,2)  | Default: 0             |
| image               | string        | Nullable, default.jpg  |
| created_at / updated_at | timestamp   |                        |

### `reservations`
| Column              | Type          | Notes                              |
| ------------------- | ------------- | ---------------------------------- |
| id                  | bigint (PK)   | Auto-increment                     |
| client_id           | bigint (FK)   | References `users.id` — on delete cascade |
| book_id             | bigint (FK)   | References `books.id` — on delete cascade  |
| reserved_at         | date          | Reservation start date             |
| return_date         | date          | Nullable — actual return date      |
| total_price         | decimal(8,2)  | Calculated total price             |
| created_at / updated_at | timestamp   |                                    |

## Scripts

### Backend (composer.json)

```bash
composer run setup    # Install deps, create .env, generate key, migrate
composer run dev      # Start dev server + queue worker + logs + Vite
composer run test     # Run Laravel tests
```

### Frontend (package.json)

```bash
npm run dev           # Start Vite dev server on port 3000
npm run build         # Build for production
npm run preview       # Preview production build
npm run lint          # Run ESLint
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

This project is open-sourced under the [MIT license](LICENSE).
