// PM2 ecosystem for Yango Play Next.js (apps/web), deployed to
// the shared droplet 139.59.68.250 alongside yasmina + translateplease.
//
// First-time install on the droplet:
//   sudo mkdir -p /etc/yango-play
//   sudo touch /etc/yango-play/.env.prod /etc/yango-play/.env.staging
//   sudo chmod 600 /etc/yango-play/.env.*
//   # fill the env files manually (Shopify tokens, Sentry DSN, GTM, Clarity)
//
//   pm2 start /opt/yango-play-web/deploy/pm2-yango-play.config.cjs --only yango-play-staging
//   pm2 start /opt/yango-play-web/deploy/pm2-yango-play.config.cjs --only yango-play-prod
//   pm2 save
//
// CI just runs `pm2 reload yango-play-{prod,staging}` after rsyncing
// the new build into /opt/yango-play-web/{prod,staging}/web/.

// standalone build lands at <base>/apps/web/ — that directory is the Node cwd.
const PROD_DIR = "/opt/yango-play-web/prod/web/apps/web";
const STAGING_DIR = "/opt/yango-play-web/staging/web/apps/web";

module.exports = {
  apps: [
    {
      name: "yango-play-prod",
      cwd: PROD_DIR,
      script: "server.js",
      // Load Shopify tokens etc. via Node 22's --env-file flag — more
      // reliable than PM2's env_file option which doesn't always propagate
      // through ecosystem reloads.
      node_args: ["--env-file=/etc/yango-play/.env.prod"],
      env: { NODE_ENV: "production", PORT: "3005", HOSTNAME: "127.0.0.1" },
      max_memory_restart: "400M",
      kill_timeout: 5000,
      wait_ready: false,
      autorestart: true,
    },
    {
      name: "yango-play-staging",
      cwd: STAGING_DIR,
      script: "server.js",
      node_args: ["--env-file=/etc/yango-play/.env.staging"],
      env: { NODE_ENV: "production", PORT: "3006", HOSTNAME: "127.0.0.1" },
      max_memory_restart: "400M",
      kill_timeout: 5000,
      wait_ready: false,
      autorestart: true,
    },
  ],
};
