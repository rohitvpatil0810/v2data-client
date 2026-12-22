'use client';

import { useRef, useState, type DragEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { FileAudio, LoaderCircle, Upload, X } from 'lucide-react';
import { z } from 'zod';
import { uploadAudio } from '@/lib/api/files';
import { createNotesRequest } from '@/lib/api/notes';
import { handleApiError } from '@/lib/form-errors';
import { formatFileSize } from '@/lib/format';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

const uploadSchema = z.object({
  audio: z
    .instanceof(File, { message: 'Choose an audio file' })
    .refine((file) => file.type.startsWith('audio/'), {
      message: 'Only audio files are allowed',
    }),
  notes: z.string().max(1000, { message: 'Keep this under 1000 characters' }).optional(),
});

type UploadFormValues = z.infer<typeof uploadSchema>;
type Stage = 'idle' | 'uploading' | 'creating';

export default function UploadPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<Stage>('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | undefined>(undefined);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<UploadFormValues>({
    resolver: zodResolver(uploadSchema),
    defaultValues: { notes: '' },
  });

  const busy = isSubmitting || stage !== 'idle';

  const chooseFile = (file: File | undefined) => {
    if (!file) return;
    setSelectedFile(file);
    setValue('audio', file, { shouldValidate: true, shouldDirty: true });
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    chooseFile(event.dataTransfer.files?.[0]);
  };

  const clearFile = () => {
    setSelectedFile(undefined);
    setValue('audio', undefined as unknown as File, { shouldValidate: false });
    if (inputRef.current) inputRef.current.value = '';
  };

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    try {
      setStage('uploading');
      setProgress(0);
      const uploaded = await uploadAudio(values.audio, setProgress);

      setStage('creating');
      const created = await createNotesRequest(uploaded.id, values.notes);
      await queryClient.invalidateQueries({ queryKey: ['notes'] });
      router.push(`/dashboard/notes/${created.id}`);
    } catch (error) {
      setStage('idle');
      setServerError(handleApiError(error, setError));
    }
  });

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-h1 font-semibold text-ink">Upload a recording</h1>
      <p className="mt-3 text-body text-muted">
        Audio only. We will transcribe your recording and turn it into structured notes you
        can read and search.
      </p>
      <p className="mt-4 max-w-prose text-small text-muted">
        Notes generation depends on upstream transcription services we do not control. This
        hobby side project has no plan limits of its own, but upstream usage limits may
        cause generation to fail or become unavailable at times, so we cannot guarantee
        every recording will be processed successfully. We are sorry for any inconvenience.
        You are welcome to try things out, and suggestions can be sent to{' '}
        <a
          href="https://rohitpatil.net/#contact"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          rohitpatil.net/#contact
        </a>
        .
      </p>

      {serverError && (
        <p
          role="alert"
          className="mt-6 rounded-md border border-line-strong bg-white px-4 py-3 text-small font-medium text-ink"
        >
          {serverError}
        </p>
      )}

      <form
        onSubmit={onSubmit}
        noValidate
        className="mt-8 space-y-6 rounded-lg border border-line bg-white p-6 md:p-8"
      >
        <Field id="audio" label="Recording" required error={errors.audio?.message}>
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            className={cn(
              'rounded-lg border-2 border-dashed border-line-strong bg-paper p-8 text-center transition-colors duration-150',
              dragging && 'border-primary bg-mist',
            )}
          >
            <label htmlFor="audio-input" className="block cursor-pointer">
              <Upload className="mx-auto size-8 text-primary" aria-hidden="true" />
              <span className="mt-3 block font-display text-body font-semibold text-ink">
                Choose an audio file
              </span>
              <span className="mt-1 block text-small text-muted">or drag and drop it here</span>
            </label>
            <input
              ref={inputRef}
              id="audio-input"
              type="file"
              accept="audio/*"
              className="sr-only"
              aria-describedby={errors.audio ? 'audio-error' : undefined}
              aria-invalid={Boolean(errors.audio)}
              onChange={(event) => chooseFile(event.target.files?.[0])}
            />
          </div>
        </Field>

        {selectedFile && (
          <div className="flex items-center gap-4 rounded-md border border-line bg-white px-4 py-3">
            <span className="grid size-12 shrink-0 place-items-center rounded-md bg-mist text-primary">
              <FileAudio className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-display text-small font-semibold text-ink">
                {selectedFile.name}
              </span>
              <span className="block text-small text-muted">{formatFileSize(selectedFile.size)}</span>
            </span>
            <Button type="button" variant="text" onClick={clearFile} disabled={busy}>
              <X className="size-4" aria-hidden="true" />
              Remove
            </Button>
          </div>
        )}

        <Field
          id="notes"
          label="Notes for this recording (optional)"
          hint="Under 1000 characters. Added to the notes for this recording."
          error={errors.notes?.message}
        >
          <Textarea
            id="notes"
            rows={3}
            className="resize-y"
            placeholder="Anything to add for this recording"
            aria-describedby={errors.notes ? 'notes-error' : 'notes-hint'}
            invalid={Boolean(errors.notes)}
            {...register('notes')}
          />
        </Field>

        {stage === 'uploading' && (
          <div>
            <p className="text-small font-semibold text-ink">Uploading… {progress}%</p>
            <div
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Upload progress"
              className="mt-2 h-2 rounded-full bg-mist"
            >
              <div
                className="h-2 rounded-full bg-primary transition-[width] duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
        {stage === 'creating' && (
          <p className="flex items-center gap-2 text-small font-semibold text-ink" role="status">
            <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />
            Sending transcription request…
          </p>
        )}

        <Button type="submit" disabled={busy} aria-busy={busy}>
          {busy && <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />}
          {stage === 'uploading'
            ? 'Uploading…'
            : stage === 'creating'
              ? 'Preparing notes…'
              : 'Upload and transcribe'}
        </Button>
      </form>
    </div>
  );
}
