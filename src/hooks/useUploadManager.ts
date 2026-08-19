import { useCallback, useEffect, useRef, useState } from 'react'
import { uploadOrderFile, removeUpload } from '@/services/files'
import type { FileType } from '@/types'

export interface PendingUpload {
  id: string
  fileType: FileType
  file: File
  /** local object URL for preview */
  previewUrl: string | null
  progress: number
  status: 'uploading' | 'done' | 'error'
  error?: string
  storagePath?: string
}

export interface UploadManagerResult {
  pending: PendingUpload[]
  uploadingCount: number
  addFiles: (files: File[], fileType: FileType) => void
  remove: (id: string) => Promise<void>
  clear: () => Promise<void>
  getUploaded: () => Array<{ file_type: FileType; file_name: string; storage_path: string; file_size: number }>
  hasUploads: boolean
}

export function useUploadManager(orderId: string): UploadManagerResult {
  const [pending, setPending] = useState<PendingUpload[]>([])
  const idRef = useRef(0)
  const orderIdRef = useRef(orderId)

  useEffect(() => {
    orderIdRef.current = orderId
  }, [orderId])

  const patch = useCallback((id: string, updater: (item: PendingUpload) => PendingUpload) => {
    setPending((prev) => prev.map((p) => (p.id === id ? updater(p) : p)))
  }, [])

  const addFiles = useCallback(
    (files: File[], fileType: FileType) => {
      for (const file of files) {
        const id = `up-${++idRef.current}-${Date.now()}`
        const previewUrl =
          fileType === 'photo' ? URL.createObjectURL(file) : fileType === 'video' ? URL.createObjectURL(file) : null
        const item: PendingUpload = { id, fileType, file, previewUrl, progress: 0, status: 'uploading' }
        setPending((prev) => [...prev, item])

        void uploadOrderFile({
          orderId: orderIdRef.current,
          fileType,
          file,
          onProgress: (pct) => patch(id, (p) => ({ ...p, progress: pct })),
        })
          .then((result) =>
            patch(id, (p) => ({ ...p, status: 'done', progress: 100, storagePath: result.storagePath })),
          )
          .catch((err: Error) =>
            patch(id, (p) => ({ ...p, status: 'error', error: err.message || 'Upload failed' })),
          )
      }
    },
    [patch],
  )

  const remove = useCallback(
    async (id: string) => {
      const item = pending.find((p) => p.id === id)
      if (item?.previewUrl) URL.revokeObjectURL(item.previewUrl)
      if (item?.storagePath) {
        await removeUpload(item.storagePath).catch(() => undefined)
      }
      setPending((prev) => prev.filter((p) => p.id !== id))
    },
    [pending],
  )

  const clear = useCallback(async () => {
    const withPaths = pending.filter((p) => p.storagePath)
    for (const item of withPaths) {
      await removeUpload(item.storagePath!).catch(() => undefined)
    }
    pending.forEach((p) => p.previewUrl && URL.revokeObjectURL(p.previewUrl))
    setPending([])
  }, [pending])

  const getUploaded = useCallback(() => {
    return pending
      .filter((p) => p.status === 'done' && p.storagePath)
      .map((p) => ({
        file_type: p.fileType,
        file_name: p.file.name,
        storage_path: p.storagePath!,
        file_size: p.file.size,
      }))
  }, [pending])

  const uploadingCount = pending.filter((p) => p.status === 'uploading').length
  const hasUploads = pending.some((p) => p.status === 'done')

  return { pending, uploadingCount, addFiles, remove, clear, getUploaded, hasUploads }
}