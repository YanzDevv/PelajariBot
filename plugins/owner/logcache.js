import fs from 'fs'
import path from 'path'
import { sendFakeQuoted } from '../../lib/fakequoted.js'

const LOG_DIR = path.join(process.cwd(), 'database', 'logs')
const LOG_FILE = path.join(LOG_DIR, 'fix-cache.txt')

if (!fs.existsSync(LOG_DIR)) fs.mkdirSync(LOG_DIR, { recursive: true })

const DEFAULT_LOG = `PatrickMD — Fix Log Cache
===========================
[2026-12-10] Menu/Allmenu
- Tambah kategori comic/komik di categoryOrder
- Tampilkan badge Ⓛ Limit / Ⓟ Premium
- Tampilkan plugin.help di baris menu

[2026-12-10] Handler delivery
- safeDeliver multi-target (chat, chatAlt, sender, senderAlt)
- m.reply fallback quoted → plain → text only

[2026-12-10] Blacklist
- isBlacklisted dipasang di handler (chat + user)
- Match jid penuh / bare / digits
- Owner tetap bisa command di chat blacklist

[2026-12-10] Logic Patrick sticker
- Konversi sharp flatten putih 512x512
- Fallback canvas + ffmpeg
- EXIF hanya jika webp tetap valid
- Fallback kirim image jika sticker gagal
- Cari media/foto*.jpg, PatrickBOT.jpg, dll

[2026-12-10] Comic plugins
- plugins/komik/* category: comic
- help contoh untuk menu
`

if (!fs.existsSync(LOG_FILE)) {
    fs.writeFileSync(LOG_FILE, DEFAULT_LOG, 'utf8')
}

export default {
    command: ['logcache', 'fixlog', 'changelog'],
    category: 'owner',
    help: ['logcache'],
    owner: true,
    execute: async (denn, m, { isOwner, args }) => {
        if (!isOwner) {
            return sendFakeQuoted(denn, m, 'Khusus owner.', { title: 'Log Cache', body: 'Owner only' })
        }
        if ((args[0] || '').toLowerCase() === 'clear') {
            fs.writeFileSync(LOG_FILE, DEFAULT_LOG, 'utf8')
            return sendFakeQuoted(denn, m, 'Log cache di-reset ke default.', { title: 'Log Cache', body: 'Cleared' })
        }
        let text = ''
        try {
            text = fs.readFileSync(LOG_FILE, 'utf8')
        } catch {
            text = DEFAULT_LOG
        }
        if (text.length > 3500) text = text.slice(-3500)
        return sendFakeQuoted(denn, m, `*LOG CACHE*\n\n${text}`, {
            title: 'Log Cache',
            body: 'Riwayat perbaikan'
        })
    }
}
