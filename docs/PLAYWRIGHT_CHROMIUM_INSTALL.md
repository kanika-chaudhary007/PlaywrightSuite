# Why Chromium May Not Install & How to Fix It

## Common reasons

### 1. **Wrong working directory (most common)**
If you run from the **workspace root** (`PDPlaywright`) instead of the **project root** (`my99_playwrite`), `npx playwright` can use a **globally** installed Playwright. That installs browsers for the global version, while the project uses **@playwright/test** from `node_modules` and expects browsers in a version-specific path → **"Executable doesn't exist"**.

**Fix:** Always run install and tests from the project folder:
```bash
cd my99_playwrite
```

### 2. **Global vs local Playwright**
If Playwright is installed globally (`npm install -g playwright`), `npx playwright install` may run the global CLI. The global version can differ from the project’s **@playwright/test** (e.g. 1.55.0), so browser paths don’t match.

**Fix:** Use the project’s Playwright explicitly:
```bash
cd my99_playwrite
npm run install:chromium
```
or:
```bash
cd my99_playwrite
node scripts/install-chromium.js
```

### 3. **Download timeout or network**
Chromium is a large download (~150 MB). Slow or unstable networks, corporate proxy, or firewall can make the download fail or hang.

**Fix:**
- Run install again; give it several minutes.
- If behind a proxy, set `HTTP_PROXY` / `HTTPS_PROXY`.
- Optional: set a longer timeout (if your install script supports it).

### 4. **Permissions (Windows)**
Installation writes to `%LOCALAPPDATA%\ms-playwright` (e.g. `C:\Users\<You>\AppData\Local\ms-playwright`). If that folder isn’t writable, install fails.

**Fix:** Run the terminal as a user that can write to that path, or fix folder permissions.

---

## Recommended: install Chromium for this project

From the **project root** (`my99_playwrite`):

```bash
cd c:\Users\pallavi.sharma\PDPlaywright\my99_playwrite
npm run install:chromium
```

Or use the script directly (same effect):

```bash
cd c:\Users\pallavi.sharma\PDPlaywright\my99_playwrite
node scripts/install-chromium.js
```

This uses the project’s **@playwright/test** CLI so the correct Chromium build is installed for your tests.
