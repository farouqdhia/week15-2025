import { PrismaClient } from '@prisma/client'
import { addMessage, deleteMessage } from './action'
import styles from './page.module.css'

const prisma = new PrismaClient()

export const dynamic = 'force-dynamic'

export default async function Home() {
  // READ:
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: 'desc' }
  })

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Simple Messenger (SQLite)</h1>
      {/* FORM INPUT (CREATE) */}
      <form action={addMessage} className={styles.form}>
        <input 
          type="text" 
          name="content" 
          placeholder="Tulis pesan..." 
          required 
          className={styles.input}
        />
        <button type="submit" className={styles.button}>Kirim</button>
      </form>

      {/* LIST PESAN (READ & DELETE) */}
      <div className={styles.messageList}>
        {messages.map((msg) => (
          <div key={msg.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.sender}>{msg.sender}</span>
              <span className={styles.date}>{msg.createdAt.toLocaleTimeString()}</span>
            </div>
            <p className={styles.content}>{msg.content}</p>
            
            {/* Tombol Delete */}
            <form action={deleteMessage.bind(null, msg.id)}>
              <button type="submit" className={styles.deleteBtn}>Hapus</button>
            </form>
          </div>
        ))}
        
        {messages.length === 0 && (
          <p className={styles.empty}>Belum ada pesan.</p>
        )}
      </div>
    </main>
  )
}