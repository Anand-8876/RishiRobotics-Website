# Rishi Robotics: Learning Platform (Next.js + Django)

A tutorial platform for Python, AI/ML and robotics courses. Course content lives in a Django REST API and is rendered by a Next.js frontend.

## Architecture

```
frontend/ (Next.js)  --fetch-->  backend/ (Django + DRF)  -->  SQLite
  /courses/[slug]                  GET /api/categories/
  /courses/[slug]/[lessonSlug]     GET /api/articles/?category=<id>
                                   GET /api/articles/<slug>/
```

- **Backend:** Django + Django REST Framework. `Category` (course) and `Article` (lesson) models with UUID keys, slugs, ordering, difficulty and reading time. Content is managed through the Django admin. CORS is enabled for the frontend.
- **Frontend:** Next.js App Router pages for the course list, course detail and lesson view, with a Markdown renderer and syntax-highlighted code blocks.

## Run locally

```bash
# Backend
cd backend
python -m venv venv && venv\Scripts\activate
pip install django djangorestframework django-cors-headers
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver          # API at http://127.0.0.1:8000/api/, admin at /admin

# Frontend
cd frontend
echo NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000/api > .env.local
npm install
npm run dev                         # http://localhost:3000
```

### Production settings

`backend/core/settings.py` reads its secrets from the environment:

| Variable | Purpose |
|---|---|
| `DJANGO_SECRET_KEY` | Required when `DJANGO_DEBUG=False` |
| `DJANGO_DEBUG` | `True` (default, local) or `False` |
| `DJANGO_ALLOWED_HOSTS` | Comma-separated hostnames |

## Stack

Next.js, React, Tailwind CSS · Django, Django REST Framework, django-cors-headers, SQLite
