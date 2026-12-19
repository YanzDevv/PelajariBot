import os from 'os'
import { formatSize } from '../../lib/helper.js'
import { sendFakeQuoted } from '../../lib/fakequoted.js'

export default {
  command: ['server'],
  category: 'info',
  execute: async (denn, m) => {
    const total = formatSize(os.totalmem())
    const free = formatSize(os.freemem())
    const used = formatSize(os.totalmem() - os.freemem())
    const cpu = os.cpus()[0]?.model || '-'
    const osUp = (os.uptime() / 3600).toFixed(1)
    await sendFakeQuoted(denn, m,
`┌─ Server Info ─┐
│ Platform : ${os.platform()}
│ Arch     : ${os.arch()}
│ CPU      : ${cpu}
│ RAM      : ${used} / ${total}
│ Free     : ${free}
│ OS Up    : ${osUp} jam
└───────────────`,
      { title: 'Server', body: 'System info' })
  }
}
