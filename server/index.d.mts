import type { Server } from 'node:http'
import type { ApiOptions } from './api.mjs'

export interface HoiServerOptions extends ApiOptions {
  /** Built client to serve. Default: `dist/` in the project. */
  distDir?: string
}

/** The static app and the API on one port. Call `listen()`; `close()` also closes the API. */
export function createHoiServer(options?: HoiServerOptions): Server
