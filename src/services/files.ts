import { supabase, supabaseConfigured } from '@/lib/supabase'
import type { FileType, OrderFile } from '@/types'

export const ORDER_BUCKET = 'orders'

export type UploadProgressHandler = (percent: number) => void

export interface UploadFileInput {
  orderId: string
  fileType: FileType
  file: File
  onProgress?: UploadProgressHandler
}

export interface UploadedFile {
  storagePath: string
  fileName: string
  fileSize: number
}

function sanitizeFileName(name: string): string {
  const cleaned = name.replace(/[^a-zA-Z0-9._-]/g, '-')
  return cleaned.length > 80 ? cleaned.slice(-80) : cleaned
}

/**
 * Uploads a file to orders/<orderId>/<type>s/<name>.
 * Uses XMLHttpRequest directly against the Supabase Storage API so we can
 * report real upload progress. RLS allows anonymous uploads into the
 * `orders` bucket but blocks anonymous reads.
 */
export async function uploadOrderFile(input: UploadFileInput): Promise<UploadedFile> {
  if (!supabaseConfigured) {
    throw new Error('Uploads are temporarily unavailable — please contact us on WhatsApp.')
  }

  const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${sanitizeFileName(input.file.name)}`
  const storagePath = `${input.orderId}/${input.fileType}s/${uniqueName}`

  if (typeof XMLHttpRequest !== 'undefined') {
    const { error } = await uploadWithXhr(storagePath, input)
    if (error) throw new Error(uploadErrorMessage(error.message))
  } else {
    const { error } = await supabase.storage.from(ORDER_BUCKET).upload(storagePath, input.file, {
      cacheControl: '3600',
      upsert: false,
      contentType: input.file.type || undefined,
      duplex: 'half',
    })
    if (error) throw new Error(uploadErrorMessage(error.message))
  }

  return { storagePath, fileName: input.file.name, fileSize: input.file.size }
}

async function uploadWithXhr(
  storagePath: string,
  input: UploadFileInput,
): Promise<{ error: { message: string } | null }> {
  const anonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ?? ''

  return new Promise((resolve) => {
    const xhr = new XMLHttpRequest()
    const url = `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/${ORDER_BUCKET}/${storagePath}`

    xhr.open('POST', url)
    xhr.setRequestHeader('apikey', anonKey)
    xhr.setRequestHeader('Authorization', `Bearer ${anonKey}`)
    xhr.setRequestHeader('x-upsert', 'false')
    xhr.setRequestHeader('cache-control', 'max-age=3600')
    xhr.setRequestHeader('content-type', input.file.type || 'application/octet-stream')

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        input.onProgress?.(Math.round((event.loaded / event.total) * 100))
      }
    }

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve({ error: null })
      } else {
        let message = xhr.statusText
        try {
          const body = JSON.parse(xhr.responseText)
          if (body?.message) message = body.message
          if (body?.error) message = String(body.error)
        } catch {
          /* ignore */
        }
        resolve({ error: { message } })
      }
    }
    xhr.onerror = () => resolve({ error: { message: 'Network error during upload' } })
    xhr.onabort = () => resolve({ error: { message: 'Upload aborted' } })

    xhr.send(input.file)
  })
}

/** Best-effort cleanup of orphaned uploads (used when order submission fails). */
export async function removeOrderFiles(_orderId: string, paths: string[]): Promise<void> {
  if (!paths.length) return
  await supabase.storage.from(ORDER_BUCKET).remove(paths)
}

export async function removeUpload(path: string): Promise<void> {
  await supabase.storage.from(ORDER_BUCKET).remove([path])
}

export async function deleteStoredFilesForOrder(files: OrderFile[]): Promise<void> {
  if (!files.length) return
  await supabase.storage.from(ORDER_BUCKET).remove(files.map((f) => f.storage_path))
}

/** Public URL — only resolves when the object is public; otherwise use signed URLs. */
export function getPublicUrl(path: string): string {
  return supabase.storage.from(ORDER_BUCKET).getPublicUrl(path).data.publicUrl
}

/** Signed URL — used by the admin to download private files. */
export async function getSignedUrl(path: string, expiresIn = 3600): Promise<string> {
  const { data, error } = await supabase.storage.from(ORDER_BUCKET).createSignedUrl(path, expiresIn)
  if (error || !data?.signedUrl) throw new Error('Could not create download link')
  return data.signedUrl
}

/** True when the environment is configured (used by callers before uploading). */
export function isStorageConfigured(): boolean {
  return supabaseConfigured
}

function uploadErrorMessage(message: string): string {
  if (/already exists/i.test(message)) return 'A file with this name already exists. Try again.'
  if (/too large/i.test(message) || /exceeded/i.test(message)) return 'File is too large to upload.'
  if (/permission|not authorized/i.test(message)) {
    return 'Upload failed because storage is not configured on the server. Contact support.'
  }
  if (/network|fetch|load failed|placeholder/i.test(message)) {
    return 'Upload failed — check your connection or contact us on WhatsApp.'
  }
  return `Upload failed: ${message}`
}
