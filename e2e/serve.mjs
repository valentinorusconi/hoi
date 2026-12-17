import { createHoiServer } from '../server/index.mjs'

createHoiServer({ dbPath: ':memory:' }).listen(4398, '127.0.0.1')
