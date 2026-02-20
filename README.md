# Supabase Edge Functions (Modular DDD)

This repository contains a Supabase Edge Function organized with modular DDD and a Hono (Edge-native) HTTP layer.

## Structure

- `supabase/functions/api/index.ts`: Edge Function entrypoint
- `supabase/functions/api/src/app.ts`: Hono app setup and route registration
- `supabase/functions/api/src/modules/blogs`: Blog DDD module (Supabase-backed)
- `supabase/functions/api/src/modules/tasks`: DDD module
- `supabase/functions/api/src/modules/users`: User DDD module (Supabase-backed)
- `supabase/functions/api/src/shared/supabase/admin-client.ts`: Supabase service-role client factory

## Routing note (Supabase)

For function name `api`, this app is configured with `basePath("/api")`.
Routes inside the function are:

- `/api/health`
- `/api/blogs`
- `/api/tasks`
- `/api/users`

Public URLs are:

- `/functions/v1/api/health`
- `/functions/v1/api/blogs`
- `/functions/v1/api/tasks`

## Endpoints

- `GET /api/health`
- `POST /api/blogs`
- `GET /api/blogs`
- `GET /api/blogs/:id`
- `PATCH /api/blogs/:id`
- `DELETE /api/blogs/:id`
- `POST /api/tasks`
- `GET /api/tasks`
- `GET /api/tasks/:id`
- `PATCH /api/tasks/:id`
- `DELETE /api/tasks/:id`
- `POST /api/users`
- `GET /api/users`

## Blog payloads

Create blog:

```json
{
  "title": "My first blog",
  "content": "Long-form text",
  "authorId": "11111111-1111-1111-1111-111111111111"
}
```

## User payloads

Create user:

```json
{
  "email": "dev@example.com"
}
```

## Run locally

```bash
supabase functions serve api --no-verify-jwt
```

Or with Deno directly:

```bash
cd supabase/functions/api
deno run --allow-net --allow-env index.ts
```

## Deploy to cloud Supabase

1. Login and link this repo to your Supabase project:

```bash
supabase login
supabase link --project-ref <your-project-ref>
```

2. Deploy function:

```bash
supabase functions deploy api --no-verify-jwt

or 

supabase functions deploy api --project-ref anjksbatrzzwnovucsyb --no-verify-jwt --use-api 
```

3. Invoke function:

```bash
curl -X GET "https://<your-project-ref>.supabase.co/functions/v1/api/health"
```

Create a blog:

```bash
curl -X POST "https://<your-project-ref>.supabase.co/functions/v1/api/blogs" \
  -H "Content-Type: application/json" \
  -d '{"title":"My first blog","content":"Long-form text","authorId":"<user-uuid>"}'
```

Create a user:

```bash
curl -X POST "https://<your-project-ref>.supabase.co/functions/v1/api/users" \
  -H "Content-Type: application/json" \
  -d '{"email":"dev@example.com"}'
```
