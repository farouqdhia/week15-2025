'use server'

import { PrismaClient } from '@prisma/client'
import { revalidatePath } from 'next/cache'

const prisma = new PrismaClient()

// CREATE:
export async function addMessage(formData: FormData) {
  const content = formData.get('content') as string
  
  if (!content) return

  try {
    await prisma.message.create({
      data: {
        content: content,
        sender: 'Anonymous',
      },
    })
    revalidatePath('/')
  } catch (error) {
    console.error("Gagal menulis ke DB (Normal jika di Vercel):", error)
  }
}

// DELETE
export async function deleteMessage(id: number) {
  try {
    await prisma.message.delete({
      where: { id },
    })
    revalidatePath('/')
  } catch (error) {
    console.error("Gagal menghapus dari DB:", error)
  }
}