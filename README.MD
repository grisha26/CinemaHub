# CinemaHub

An interactive platform for finding movies and actors with a responsive UI built with Next.js and a Django backend.

## Features

- Browse popular movies and actors
- Search for movies and actors
- View detailed movie information
- User authentication and profile management
- Responsive design for all devices

## Technologies Used

### Frontend
- Next.js (React framework)
- TypeScript
- Tailwind CSS
- Redux for state management

### Backend
- Django REST Framework
- Django Simple JWT for authentication
- SQLite database

## Project Structure

```
.
├── client/                 # Next.js frontend
│   ├── components/         # Reusable components
│   ├── pages/              # Page routes
│   ├── reducers/           # Redux reducers
│   ├── store/              # Redux store configuration
│   └── styles/             # Global styles
├── server/                 # Django backend
│   ├── core/               # Main app
│   ├── server/             # Django settings
│   └── manage.py           # Django management script
└── README.md               # This file
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- Python (v3.8 or higher)
- npm or yarn

### Backend Setup
1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   - On macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Run database migrations:
   ```bash
   python manage.py migrate
   ```

6. Create a superuser (optional):
   ```bash
   python manage.py createsuperuser
   ```

7. Start the Django development server:
   ```bash
   python manage.py runserver
   ```

### Frontend Setup
1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   yarn install
   ```

3. Start the development server:
   ```bash
   yarn dev
   ```

## API Endpoints

### Authentication
- `POST /api/users/login/` - User login
- `POST /api/users/register/` - User registration
- `GET /api/users/profile/` - Get user profile
- `PUT /api/users/profile/` - Update user profile

### Movies
- `GET /api/movies/` - Get all movies
- `GET /api/movies/:id/` - Get movie details
- `GET /api/movies/top/` - Get top movies

### Actors
- `GET /api/actors/` - Get all actors
- `GET /api/actors/:id/` - Get actor details

## License

This project is licensed under the MIT License.
