'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LoaderCircle, Mic, Square, X } from 'lucide-react';
import { requestLiveTicket } from '@/lib/api/live';
import { API_BASE_URL } from '@/lib/site';
import { Button } from '@/components/ui/button';
import { LanguageBadge } from '@/components/ui/language-badge';

type Phase = 'idle' | 'requesting' | 'recording' | 'stopping' | 'done' | 'error';

const PHASE_LABELS: Record<Phase, string> = {
  idle: 'Ready to record',
  requesting: 'Starting…',
  recording: 'Recording',
  stopping: 'Finishing…',
  done: 'Done',
  error: 'Needs attention',
};

function formatElapsed(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

interface ServerMessage {
  type?: string;
  text?: string;
  detectedLanguage?: string | null;
  noteId?: number;
  message?: string;
}

export function LiveRecorder() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>('idle');
  const [elapsedSec, setElapsedSec] = useState(0);
  const [level, setLevel] = useState(0);
  const [finals, setFinals] = useState<string[]>([]);
  const [interim, setInterim] = useState('');
  const [detectedLanguage, setDetectedLanguage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const socketRef = useRef<WebSocket | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const workletNodeRef = useRef<AudioWorkletNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const startedAtRef = useRef(0);
  const doneRef = useRef(false);
  const cancelledRef = useRef(false);

  const cleanupAudio = () => {
    workletNodeRef.current?.disconnect();
    workletNodeRef.current = null;
    analyserRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }
  };

  const failRecording = (message: string) => {
    if (doneRef.current || cancelledRef.current) return;
    setErrorMessage(message);
    setPhase('error');
    cleanupAudio();
    socketRef.current?.close();
    socketRef.current = null;
  };

  useEffect(() => {
    if (phase !== 'recording') return;
    const timer = setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startedAtRef.current) / 1000));
    }, 500);
    return () => clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'recording') return;
    const timer = setInterval(() => {
      const analyser = analyserRef.current;
      if (!analyser) return;
      const samples = new Float32Array(analyser.fftSize);
      analyser.getFloatTimeDomainData(samples);
      const rms = Math.sqrt(samples.reduce((sum, value) => sum + value * value, 0) / samples.length);
      setLevel(Math.min(1, rms * 3));
    }, 100);
    return () => clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    return () => {
      cancelledRef.current = true;
      cleanupAudio();
      socketRef.current?.close();
    };
  }, []);

  const handleServerMessage = (raw: string) => {
    let message: ServerMessage;
    try {
      message = JSON.parse(raw) as ServerMessage;
    } catch {
      return;
    }

    if (message.detectedLanguage) {
      setDetectedLanguage(message.detectedLanguage);
    }

    if (message.type === 'interim') {
      setInterim(message.text ?? '');
    } else if (message.type === 'final') {
      if (message.text) {
        setFinals((current) => [...current, message.text as string]);
      }
      setInterim('');
    } else if (message.type === 'complete' && typeof message.noteId === 'number') {
      doneRef.current = true;
      setPhase('done');
      cleanupAudio();
      socketRef.current = null;
      router.push(`/dashboard/notes/${message.noteId}`);
    } else if (message.type === 'error') {
      failRecording('Live transcription failed. Please try again in a moment.');
    }
  };

  const start = async () => {
    setErrorMessage(null);
    setFinals([]);
    setInterim('');
    setDetectedLanguage(null);
    setElapsedSec(0);
    setLevel(0);
    doneRef.current = false;
    cancelledRef.current = false;
    setPhase('requesting');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      streamRef.current = stream;

      const audioContext = new AudioContext({ sampleRate: 16_000 });
      audioContextRef.current = audioContext;
      await audioContext.resume();
      await audioContext.audioWorklet.addModule('/pcm-worklet.js');

      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 512;
      analyserRef.current = analyser;
      source.connect(analyser);

      const node = new AudioWorkletNode(audioContext, 'pcm-capture');
      workletNodeRef.current = node;
      node.port.onmessage = (event) => {
        if (socketRef.current?.readyState === WebSocket.OPEN) {
          socketRef.current.send(event.data as ArrayBuffer);
        }
      };
      source.connect(node);
      node.connect(audioContext.destination);

      // Fetch the ticket last: it expires in 2 minutes and must not be
      // spent waiting on microphone permission or audio setup above.
      const { ticket } = await requestLiveTicket();
      const wsBase = API_BASE_URL.replace(/^http/, 'ws');
      const socket = new WebSocket(`${wsBase}/ws/live?ticket=${encodeURIComponent(ticket)}`);
      socket.binaryType = 'arraybuffer';
      socketRef.current = socket;

      socket.onmessage = (event) => handleServerMessage(String(event.data));
      socket.onerror = () => failRecording('Connection to live transcription failed. Please try again.');
      socket.onclose = () => {
        if (!doneRef.current && !cancelledRef.current) {
          failRecording('The live connection closed unexpectedly. Please try again.');
        }
      };
      socket.onopen = () => {
        startedAtRef.current = Date.now();
        setPhase('recording');
      };
    } catch (error) {
      cleanupAudio();
      socketRef.current = null;
      const denied =
        error instanceof DOMException &&
        (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError');
      setErrorMessage(
        denied
          ? 'Microphone access was denied. Allow microphone access in your browser settings, then try again.'
          : 'Could not start recording. Check your connection and try again.',
      );
      setPhase('error');
    }
  };

  const stop = () => {
    // Freeze the recording clock at the stop moment; finishing may take a
    // few seconds while notes generate and should not inflate the duration.
    if (startedAtRef.current > 0) {
      setElapsedSec(Math.floor((Date.now() - startedAtRef.current) / 1000));
    }
    setPhase('stopping');
    cleanupAudio();
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify({ type: 'stop' }));
    }
  };

  const cancel = () => {
    cancelledRef.current = true;
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify({ type: 'cancel' }));
    }
    cleanupAudio();
    socketRef.current?.close();
    socketRef.current = null;
    setFinals([]);
    setInterim('');
    setDetectedLanguage(null);
    setElapsedSec(0);
    setLevel(0);
    setErrorMessage(null);
    setPhase('idle');
  };

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-h1 font-semibold text-ink">Record a note</h1>
      <p className="mt-3 max-w-prose text-lead text-muted">
        Speak naturally. Your words will be transcribed while you record, and structured
        notes will be ready when you stop.
      </p>
      <p className="mt-3 max-w-prose text-small text-muted">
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

      <section aria-label="Live recorder" className="mt-8 rounded-lg border border-line bg-white p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 font-display text-body font-semibold text-ink" role="status">
            {(phase === 'recording' || phase === 'stopping') && (
              <span className="size-2.5 rounded-full bg-signal-deep motion-safe:animate-pulse" aria-hidden="true" />
            )}
            {PHASE_LABELS[phase]}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <p className="font-display text-body font-semibold text-muted tabular-nums">
              {formatElapsed(elapsedSec)}
            </p>
            {(phase === 'idle' || phase === 'error') && (
              <Button type="button" onClick={start}>
                <Mic className="size-4" aria-hidden="true" />
                Start recording
              </Button>
            )}
            {phase === 'requesting' && (
              <Button type="button" disabled aria-busy="true">
                <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />
                Starting…
              </Button>
            )}
            {phase === 'recording' && (
              <>
                <Button type="button" onClick={stop}>
                  <Square className="size-4" aria-hidden="true" />
                  Stop and generate notes
                </Button>
                <Button type="button" variant="secondary" onClick={cancel}>
                  <X className="size-4" aria-hidden="true" />
                  Cancel
                </Button>
              </>
            )}
            {phase === 'stopping' && (
              <Button type="button" disabled aria-busy="true">
                <LoaderCircle className="size-4 motion-safe:animate-spin" aria-hidden="true" />
                Finishing…
              </Button>
            )}
          </div>
        </div>

        {errorMessage && (
          <p
            role="alert"
            className="mt-5 rounded-md border border-line-strong bg-white px-4 py-3 text-small font-medium text-ink"
          >
            {errorMessage}
          </p>
        )}

        <div className="mt-5">
          <div className="flex items-center justify-between">
            <span className="text-small text-muted">Input level</span>
          </div>
          <div
            role="progressbar"
            aria-label="Input level"
            aria-valuenow={Math.round(level * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            className="mt-2 h-2 rounded-full bg-mist"
          >
            <div className="h-full rounded-full bg-primary" style={{ width: `${Math.round(level * 100)}%` }} />
          </div>
        </div>

        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-h3 font-semibold text-ink">Live transcript</h2>
            {detectedLanguage && <LanguageBadge code={detectedLanguage} />}
          </div>
          <div className="mt-3 min-h-40 rounded-lg border border-line bg-paper p-5">
            {finals.length === 0 && !interim ? (
              <p className="text-body text-muted">Your words will appear here while you speak.</p>
            ) : (
              <>
                {finals.map((line, index) => (
                  <p key={index} className="text-body text-ink">
                    {line}
                  </p>
                ))}
                {interim && <p className="text-body text-muted">{interim}</p>}
              </>
            )}
          </div>
        </div>

      </section>

      <p className="mt-4 text-small text-muted">
        Your recording and transcript are private to your account. Closing this page while
        recording discards the recording.
      </p>
    </div>
  );
}
