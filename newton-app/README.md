# Newton - Enterprise Application Portal

A Windows desktop application that provides secure access to the Dexter Teams enterprise portal using **Microsoft Edge WebView2** with automatic SSO authentication.

## Features

- **WebView2 (Edge-based)**: Uses Microsoft Edge WebView2 for rendering
- **Automatic SSO**: Leverages Windows device credentials for MSAL authentication
- **No Login Popups**: Uses logged-in Windows/Azure AD credentials automatically
- **Single Executable**: Packaged as a single `.exe` file

## How It Works

- Uses `webview-nodejs` which automatically uses **WebView2 (Edge)** on Windows
- WebView2 supports Windows Integrated Authentication (WIA) for SSO
- The app loads the enterprise URL and uses the device's SSO credentials

## Building the App

### Option 1: Using GitHub Actions (Recommended)

This is the easiest way - no local Windows machine needed!

1. **Push this code to a GitHub repository**

2. **GitHub Actions will automatically build** the Windows executable

3. **Download the artifact**:
   - Go to your repo → Actions tab
   - Click the latest workflow run
   - Download `Newton-Windows-x64` artifact
   - Extract to get `Newton.exe`

### Option 2: Manual Build (Requires Windows)

If you have access to a Windows machine with Node.js:

```bash
# Install dependencies
npm install

# Build the executable
npm run build:win

# Output: dist/Newton.exe
```

## GitHub Repository Setup

1. Create a new GitHub repository

2. Push this code:
   ```bash
   cd newton-app
   git init
   git add .
   git commit -m "Initial commit - Newton app"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/newton-app.git
   git push -u origin main
   ```

3. Go to **Actions** tab in your repository

4. The build will start automatically

5. Once complete, download the artifact containing `Newton.exe`

## Creating a Release

To create a downloadable release:

1. Create and push a tag:
   ```bash
   git tag v1.0.0
   git push origin v1.0.0
   ```

2. GitHub Actions will automatically create a release with `Newton.exe` attached

## SSO Requirements

For automatic SSO to work on the target Windows machine:

1. **Azure AD Joined Device**: The Windows device must be Azure AD joined or hybrid joined
2. **Logged in User**: User must be logged into Windows with their Azure AD account
3. **WebView2 Runtime**: Must be installed (comes pre-installed on Windows 10/11)
4. **Network Access**: Must have access to Microsoft authentication endpoints

### Verifying Azure AD Join Status

On the Windows machine, run in Command Prompt:
```cmd
dsregcmd /status
```

Look for `AzureAdJoined : YES` or `DomainJoined : YES`

## Troubleshooting

### SSO Not Working
- Verify the device is Azure AD joined
- Ensure user is logged in with the correct domain account
- Check network connectivity to `login.microsoftonline.com`

### WebView2 Not Found
- WebView2 comes pre-installed on Windows 10/11
- If missing, download from: https://developer.microsoft.com/en-us/microsoft-edge/webview2/

### App Won't Start
- Ensure WebView2 Runtime is installed
- Try running as Administrator
- Check Windows Event Viewer for errors

## File Structure

```
newton-app/
├── package.json           # Project configuration
├── src/
│   └── main.js           # Main application code
├── .github/
│   └── workflows/
│       └── build.yml     # GitHub Actions build workflow
├── .gitignore
└── README.md
```

## Configuration

To change the target URL or window settings, edit `src/main.js`:

```javascript
const CONFIG = {
    title: 'Newton',
    url: 'https://enterprise-apps',
    width: 1400,
    height: 900,
    resizable: true,
    debug: false
};
```

## License

Copyright © 2026 Nikhil Thomas. All Rights Reserved.
