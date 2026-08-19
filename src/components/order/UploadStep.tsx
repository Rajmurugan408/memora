import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { FileUploader } from '@/components/order/FileUploader'
import { Alert } from '@/components/common/Alert'
import { FILE_LIMITS } from '@/data/catalog'
import type { FileType } from '@/types'
import type { UploadManagerResult } from '@/hooks/useUploadManager'

interface UploadStepProps {
  uploads: UploadManagerResult
  onNext: () => void
  onBack: () => void
  onAddFiles: (fileType: FileType, files: File[]) => void
  submitting: boolean
}

export function UploadStep({ uploads, onNext, onBack, onAddFiles, submitting }: UploadStepProps) {
  const hasErrors = uploads.pending.some((p) => p.status === 'error')
  const canContinue = uploads.hasUploads && uploads.uploadingCount === 0 && !hasErrors

  const handleAdd = (fileType: FileType, files: File[]) => {
    onAddFiles(fileType, files)
  }

  return (
    <div className="animate-fade-in mx-auto max-w-2xl">
      <div className="mb-7 text-center">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Add their memories 📸</h2>
        <p className="mt-2 text-sm text-ink/60 sm:text-base">
          Upload photos, videos or music — it goes straight into your surprise (private & secure).
        </p>
      </div>

      <div className="space-y-5">
        <FileUploader
          fileType="photo"
          items={uploads.pending.filter((p) => p.fileType === 'photo')}
          onAdd={(files) => handleAdd('photo', files)}
          onRemove={uploads.remove}
          disabled={submitting}
        />
        <FileUploader
          fileType="video"
          items={uploads.pending.filter((p) => p.fileType === 'video')}
          onAdd={(files) => handleAdd('video', files)}
          onRemove={uploads.remove}
          disabled={submitting}
        />
        <FileUploader
          fileType="audio"
          items={uploads.pending.filter((p) => p.fileType === 'audio')}
          onAdd={(files) => handleAdd('audio', files)}
          onRemove={uploads.remove}
          disabled={submitting}
        />
      </div>

      <div className="mt-6">
        {hasErrors ? (
          <Alert variant="error" title="Some files failed to upload">
            Remove the failed files and try uploading them again.
          </Alert>
        ) : uploads.pending.length === 0 ? (
          <Alert variant="info">
            No files yet — that’s okay! You can also submit without files and share them with us on WhatsApp later.
          </Alert>
        ) : (
          <Alert variant="success">
            {uploads.pending.filter((p) => p.status === 'done').length} file(s) uploaded safely. You can keep adding
            more or continue.
          </Alert>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <Button variant="ghost" onClick={onBack} disabled={submitting}>
          <ArrowLeft className="size-4" />
          Back
        </Button>
        <Button onClick={onNext} size="lg" disabled={!canContinue || submitting}>
          Review Your Order
          <ArrowRight className="size-5" />
        </Button>
      </div>
      <p className="mt-3 text-center text-xs text-ink/40">
        Max {FILE_LIMITS.photo.maxFiles} photos · {FILE_LIMITS.video.maxFiles} videos · {FILE_LIMITS.audio.maxFiles} music files
      </p>
    </div>
  )
}