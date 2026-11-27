# APEX VAULT

A Next.js + Supabase shop starter with customer username-token access, Supabase-authenticated admins, product management, cart, checkout and order management.

## Important security model

The customer login is username-only as requested. **A generated username is a bearer credential**: anyone who knows it can use that account. The generator therefore creates long, random email-shaped usernames. Do not use predictable usernames such as `customer001@example.com`. For real money or sensitive customer data, add a second factor or password/passkey.

Admin access is separate and uses Supabase Auth. `ADMIN_EMAILS` is an allowlist. Create admin users in Supabase Authentication and verify their email. Never expose the service-role key in browser code.

## 1. Supabase setup

1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. In Authentication > Providers, enable Email. Create your admin user in Authentication > Users (or sign up through Supabase), then add its email to `ADMIN_EMAILS`.
4. Copy Project URL, anon/public key and service_role key from Project Settings > API.
5. Copy `.env.example` to `.env.local` and fill in all values.

## 2. Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Visit `/admin/login` to sign in as an allowlisted admin.

## 3. Deploy to Vercel

1. Push this project folder to a GitHub repository.
2. In Vercel choose Add New > Project and import the repository.
3. Add all variables from `.env.example` in Project Settings > Environment Variables.
4. Set `NEXT_PUBLIC_SITE_URL` to your production URL, e.g. `https://apex-vault.vercel.app`.
5. Deploy. Redeploy after changing environment variables.

## 4. Admin usage

- Sign in at `/admin/login` with the Supabase Auth email/password.
- `/admin` allows creating/deactivating/deleting customer usernames, products and order status updates.
- Customer usernames are generated randomly by the server and can be copied from the admin screen.
- Customer login is at `/login`.

## Notes / production checklist

- This starter stores order contact details and should be covered by your privacy notice and retention policy.
- Checkout creates a pending order; it does not charge a payment method. Integrate a legitimate payment provider before accepting online payments.
- Add Supabase Auth email confirmation and strong admin passwords.
- Configure Supabase backups, rate limits, monitoring and a custom domain.
- Keep `SUPABASE_SERVICE_ROLE_KEY` and `SESSION_SECRET` private.
