# VinylVault backup — 2026-10-12

Repository: https://github.com/samsusan936602-pixel/vinylvault

`master` contains the active source. This backup branch adds archives and checksums; it does not change the website implementation.

## Restore for changes

```powershell
git clone https://github.com/samsusan936602-pixel/vinylvault.git
cd vinylvault
npm ci
npm run dev
```

Use `npm run build` to regenerate `out/`. The current package.json uses Next.js 16 and React 19; older handoff documents describe earlier versions.

## Restore archived data

Checkout `codex/backup-20261012` to retrieve this directory. `manifest.json` records SHA-256 for all tracked files and archived files.

- `local-auxiliary.zip`: local design/tooling artifacts, diagnostics, and ignored auxiliary scripts.
- `static-export.zip`: existing deployable static output, without rebuilding.
- `historical-images.zip`: all files from E:/web/web28-backups, including original JPG recovery archives.

Dependency directories and regenerable build caches are excluded. Credentials are not included. Local SSH keys remain in C:/Users/app/.ssh.

## Future server changes

No server address, login account, document root, or VinylVault-specific SSH key mapping was found in this project. Verify these before server edits or deployments. Directly editing exported HTML on a server does not update the GitHub source and may be overwritten by the next build; back up server changes and sync corresponding source changes to GitHub.
