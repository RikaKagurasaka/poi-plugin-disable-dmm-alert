const SELECTORS = {
  GAME_WEBVIEW: 'webview.kancolle-webview'
}

class DisableDmmAlertService {
  constructor() {
    this.hasInitialized = false
    this.webviewListener = null
    console.log('[webview-script] Service constructed')
  }

  initialize() {
    if (this.hasInitialized) return
    this.hasInitialized = true
    console.log('[webview-script] Service initializing')
    this.injectScriptBeforeLoad()
  }

  injectScriptBeforeLoad() {
    try {
      const gameWebView = document.querySelector(SELECTORS.GAME_WEBVIEW)
      if (!gameWebView) {
        console.log('[webview-script] Webview not found. Will try again later.')
        setTimeout(() => this.injectScriptBeforeLoad(), 2000)
        return
      }

      console.log('[webview-script] Found webview, setting up listeners')

      this.webviewListener = () => {
        console.log('[webview-script] Webview load-commit event triggered')
        this.runInjectedScript(gameWebView)
      }

      gameWebView.addEventListener('load-commit', this.webviewListener)
      this.runInjectedScript(gameWebView)
    } catch (e) {
      console.error('[webview-script] Error setting up webview script:', e)
    }
  }

  async runInjectedScript(webview) {
    try {
      console.log('[webview-script] Injecting script into webview')
      await webview.executeJavaScript(`(function() {
        if (window.__poiOriginalAlert) return;
        window.__poiOriginalAlert = window.alert;
        window.alert = function(message) {
          if (String(message).indexOf('ページ更新') !== -1) {
            console.log('[webview-script] Suppressed alert:', message);
            return false;
          }
          return window.__poiOriginalAlert(message);
        };
      })();`)
      console.log('[webview-script] Script injected')
    } catch (err) {
      console.error('[webview-script] Failed to execute script in webview:', err)
    }
  }

  destroy() {
    this.hasInitialized = false
    const gameWebView = document.querySelector(SELECTORS.GAME_WEBVIEW)
    if (gameWebView && this.webviewListener) {
      gameWebView.removeEventListener('load-commit', this.webviewListener)
    }
    this.webviewListener = null
    console.log('[webview-script] Service destroyed')
  }
}

export default DisableDmmAlertService
