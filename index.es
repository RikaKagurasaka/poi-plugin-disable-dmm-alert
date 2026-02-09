import DisableDmmAlertService from './views/disable-dmm-alert-service'

export const reactClass = null

// Service singleton
let service = null

// Plugin lifecycle methods
export const pluginDidLoad = () => {
  console.log('[webview-script] Plugin loading')
  try {
    service = new DisableDmmAlertService()
    service.initialize()
    console.log('[webview-script] Service initialized')
  } catch (e) {
    console.error('[webview-script] Error initializing service:', e)
  }
}

export const pluginWillUnload = () => {
  console.log('[webview-script] Plugin unloading')
  if (service) {
    service.destroy()
    service = null
    console.log('[webview-script] Service destroyed')
  }
}
