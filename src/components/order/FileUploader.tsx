import { useRef } from 'react'
import { CheckCircle2, FileWarning, Image, Loader2, Music, Trash2, UploadCloud, Video } from 'lucide-react'
import type { FileType } from '@/types'
import { FILE_LIMITS, FILE_TYPE_META } from '@/data/catalog'
import { formatBytes } from '@/utils/format'
import { cn } from '@/utils/cn'
import type { PendingUpload } from '@/hooks/useUploadManager'

interface FileUploaderProps {
  fileType: FileType
  items: PendingUpload[]
  onAdd: (files: File[]) => void
  onRemove: (id: string) => void
  disabled?: boolean
}

const TYPE_ICONS = {
  photo: Image,
  video: Video,
  audio: Music,
}

const ACCEPT_MAP: Record<FileType, string> = {
  photo: 'image/jpeg,image/png,image/webp,image/gif',
  video: 'video/mp4,video/webm,video/quicktime',
  audio: 'audio/mpeg,audio/wav,audio/ogg,audio/mp4,audio/aac,audio/x-m4a',
}

export function FileUploader({ fileType, items, onAdd, onRemove, disabled }: FileUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const meta = FILE_TYPE_META[fileType]
  const limits = FILE_LIMITS[fileType]
  const Icon = TYPE_ICONS[fileType]
  const currentCount = items.length

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList?.length) return
    const files = Array.from(fileList)
    onAdd(files)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div className="rounded-3xl border border-rose-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-100 to-pink-100 text-rose-600">
            <Icon className="size-5" />
          </span>
          <div>
            <h3 className="font-display text-sm font-bold text-ink sm:text-base">
              {meta.label} {meta.emoji}
            </h3>
            <p className="text-xs text-ink/50">{meta.hint}</p>
          </div>
        </div>
        <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600">
          {currentCount}/{limits.maxFiles}
        </span>
      </div>

      <button
        type="button"
        disabled={disabled || currentCount >= limits.maxFiles}
        onClick={() => inputRef.current?.click()}
        className={cn(
          'mt-4 flex w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-7 transition-all duration-200',
          disabled || currentCount >= limits.maxFiles
            ? 'border-rose-100 bg-rose-50/40 opacity-60'
            : 'border-rose-200 bg-rose-50/50 hover:border-rose-400 hover:bg-rose-50',
        )}
      >
        <UploadCloud className="size-7 text-rose-400" />
        <p className="text-sm font-semibold text-ink/70">
          Tap to upload {fileType === 'photo' ? 'photos' : fileType === 'video' ? 'videos' : 'music'}
        </p>
        <p className="text-xs text-ink/45">
          {limits.accept
            .split(',')
            .map((m) => m.split('/')[1]?.toUpperCase())
            .join(', ')}
          {' · '}max {limits.maxSizeMB} MB each
        </p>
      </button>

      <input
        ref={inputRef}
        type="file"
        multiple
        accept={ACCEPT_MAP[fileType]}
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
        aria-label={`Upload ${meta.label}`}
      />

      {items.length > 0 && (
        <ul className="mt-4 space-y-2.5">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 rounded-2xl border border-rose-50 bg-cream p-3">
              {item.fileType === 'photo' && item.previewUrl ? (
                <img
                  src={item.previewUrl}
                  alt=""
                  loading="lazy"
                  className="size-12 shrink-0 rounded-xl object-cover"
                />
              ) : (
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                  {item.fileType === 'video' ? '🎬' : '🎵'}
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink">{item.file.name}</p>
                <p className="text-xs text-ink/45">{formatBytes(item.file.size)}</p>
                {item.status === 'uploading' && (
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-rose-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-rose-500 to-pink-500 transition-all duration-200"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                )}
              </div>
              {item.status === 'uploading' && (
                <Loader2 className="size-5 shrink-0 animate-spin text-rose-500" />
              )}
              {item.status === 'done' && (
                <CheckCircle2 className="size-5 shrink-0 text-emerald-500" />
              )}
              {item.status === 'error' && (
                <span className="flex items-center gap-1 text-xs font-semibold text-red-600" title={item.error}>
                  <FileWarning className="size-4" />
                </span>
              )}
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                aria-label={`Remove ${item.file.name}`}
                className="flex size-8 shrink-0 items-center justify-center rounded-full text-ink/40 transition-colors hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}