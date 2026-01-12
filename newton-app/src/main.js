/**
 * Newton - Enterprise Application Portal
 * 
 * Uses WebView2 (Microsoft Edge) on Windows for rendering
 * with automatic SSO authentication support.
 */

const { Webview } = require('webview-nodejs');

// Configuration
const CONFIG = {
    title: 'Newton',
    url: 'https://enterprise-apps',
    width: 1400,
    height: 900,
    resizable: true,
    debug: false // Set to true for development
};

/**
 * Initialize and run the Newton application
 */
async function main() {
    try {
        console.log('Starting Newton...');
        
        // Create webview instance
        // On Windows, this uses WebView2 (Edge) automatically
        const webview = new Webview(CONFIG.debug);
        
        // Set window properties
        webview.title(CONFIG.title);
        webview.size(CONFIG.width, CONFIG.height);
        
        // Navigate to the target URL
        // WebView2 on Windows will use the system's Windows Hello/SSO credentials
        webview.navigate(CONFIG.url);
        
        // Run the webview (blocking call)
        webview.run();
        
        // Cleanup
        webview.destroy();
        
    } catch (error) {
        console.error('Failed to start Newton:', error.message);
        process.exit(1);
    }
}

// Run the application
main();
