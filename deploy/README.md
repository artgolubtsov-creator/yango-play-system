# deploy/

Infrastructure that lives ON the droplet (`yasmina-droplet`, `139.59.68.250`) but is OWNED by this repo. Edit here, never on the droplet directly — `sync-nginx.sh` overwrites the droplet copy on every deploy.

## Environments

| Branch | Env | Landing URL | Storybook URL | Paths on droplet |
| --- | --- | --- | --- | --- |
| `main` | prod | `getyangoplay.com` (public) | `storybook.getyangoplay.com` (basic auth) | `/opt/yango-play-web/{landing,storybook}` |
| `staging` | staging | `staging.getyangoplay.com` (basic auth) | `staging-storybook.getyangoplay.com` (basic auth) | `/opt/yango-play-web/staging/{landing,storybook}` |

Push to main → CI builds and deploys to prod paths. Push to staging → CI deploys to staging paths. Both runs also sync nginx vhosts from this repo.

Staging credentials: user `michaelbrowk`, password stored in GH secret `YANGO_PLAY_INTERNAL_BASIC_AUTH_PW`. Same password protects both staging landing and all storybook hostnames (prod + staging). Rotate via `htpasswd -B /etc/nginx/auth/yango-play-storybook.htpasswd michaelbrowk` on the droplet, then update the GH secret.

## Files

- `nginx/yango-play-*.conf` — four vhost configs. Single source of truth.
- `sync-nginx.sh` — copies vhosts → `/etc/nginx/sites-available/`, validates via `nginx -t`, reloads on success. Invoked by CI after rsync.
- `CLOUDFLARE.md` — current CF setup and Phase 2 (Next.js) plan.

## Adding a new subdomain

1. Add an A record in DNS (currently GoDaddy, will be Cloudflare after migration).
2. On the droplet, extend the LE cert: `certbot --nginx --expand -d getyangoplay.com -d ... -d NEW.getyangoplay.com`.
3. Add a new `deploy/nginx/yango-play-<name>.conf` in this repo referencing `/etc/letsencrypt/live/getyangoplay.com/fullchain.pem`.
4. Commit, push to staging (then main). CI runs `sync-nginx.sh` which enables it via `ln -s` automatically.

## Editing existing vhosts

1. Edit `deploy/nginx/yango-play-*.conf`.
2. Push to `staging` to verify on staging env (CI runs `nginx -t` before reloading — bad configs never go live).
3. Merge PR → `main` → CI applies the same vhost changes to prod.

Never SSH into the droplet and edit `/etc/nginx/sites-available/yango-play-*` directly — the next deploy overwrites your change.

## Static-asset caching

The landing vhost emits two layers of `Cache-Control`:
- Server-level: `public, max-age=300, must-revalidate` — applies to HTML so a content edit propagates in 5 min (and Cloudflare can edge-cache).
- Location-level: `public, max-age=604800, immutable` — applies to hashed assets (css/js/images/fonts), 7-day cache.

Location-level `add_header` replaces (doesn't merge with) server-level in nginx, so asset Cache-Control overrides HTML Cache-Control as intended.
