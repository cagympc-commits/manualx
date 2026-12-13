import {useEffect, useRef, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import {
  QUIZ_STEPS,
  QuizAnswers,
  QuizOption,
} from '../data/quizData';
import {ResilientImage} from './ResilientImage';

interface QuizEngineProps {
  sealImageSrc: string;
}

type QuizPhase = 'questions' | 'analyzing' | 'result';

const RESULT_PRODUCT_IMAGE = '/media/manual-cipriano.png';
const RESULT_PRODUCT_IMAGE_FALLBACK = 'https://u.pone.rs/phjisccu.png';
const CHECKOUT_URL = 'https://ggcheckout.app/checkout/v2/Ecra56GKXfmKks3AvYDOVO';
const INITIAL_COUNTDOWN_SECONDS = 15 * 60;

function WhatsAppIcon({className = 'h-4 w-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.91c0 2.1.55 4.15 1.59 5.96L0 24l6.31-1.65a11.88 11.88 0 0 0 5.75 1.47h.01c6.57 0 11.92-5.35 11.92-11.91a11.86 11.86 0 0 0-3.47-8.43Zm-8.46 18.33h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.75.98 1-3.65-.24-.37a9.87 9.87 0 0 1-1.51-5.27c0-5.46 4.44-9.9 9.91-9.9a9.84 9.84 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7c0 5.47-4.44 9.9-9.9 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function QuizEngine({sealImageSrc}: QuizEngineProps) {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [phase, setPhase] = useState<QuizPhase>('questions');
  const [answers, setAnswers] = useState<QuizAnswers>({
    userName: '',
    targetName: '',
  });
  const [nameError, setNameError] = useState('');
  const [selectionError, setSelectionError] = useState('');
  const [videoError, setVideoError] = useState(false);
  const [videoUnlocked, setVideoUnlocked] = useState(false);
  const [videoProgressSeconds, setVideoProgressSeconds] = useState(0);
  const [countdownSeconds, setCountdownSeconds] = useState(INITIAL_COUNTDOWN_SECONDS);

  const containerRef = useRef<HTMLDivElement>(null);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const marqueeGroupRef = useRef<HTMLDivElement>(null);
  const hasInteractedRef = useRef(false);
  const currentStep = QUIZ_STEPS[currentStepIdx];
  const progressPercent = Math.round(((currentStepIdx + 1) / QUIZ_STEPS.length) * 100);

  useEffect(() => {
    if (!hasInteractedRef.current) {
      hasInteractedRef.current = true;
      return;
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, [currentStepIdx, phase]);

  useEffect(() => {
    if (phase !== 'analyzing') {
      return;
    }
    const timer = window.setTimeout(() => {
      setPhase('result');
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'result') {
      return;
    }
    const intervalId = window.setInterval(() => {
      setCountdownSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'questions' || currentStep.type !== 'social_proof') {
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let offset = 0;
    const speedPxPerSec = 70;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const loopWidth = marqueeGroupRef.current?.offsetWidth ?? 0;
      if (loopWidth > 0 && marqueeTrackRef.current) {
        offset += speedPxPerSec * dt;
        if (offset >= loopWidth) {
          offset -= loopWidth;
        }
        marqueeTrackRef.current.style.transform = `translate3d(-${offset}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [phase, currentStep.type]);

  const getCurrentStepSelectedId = (): string | undefined => {
    if (currentStep.id === 'goal') {
      return answers.goal;
    }
    if (currentStep.id === 'names') {
      return undefined;
    }
    const val = answers[currentStep.id as keyof QuizAnswers];
    return typeof val === 'string' ? val : undefined;
  };

  const handleSelectOption = (option: QuizOption) => {
    setSelectionError('');
    const updated: QuizAnswers = {...answers};
    if (currentStep.id === 'gender') {
      updated.gender = option.id as 'homem' | 'mulher';
    } else if (currentStep.id === 'goal') {
      updated.goal = option.goalWeight;
      updated.goalLabel = option.label;
    } else if (currentStep.id === 'contact') {
      updated.contact = option.id;
    } else if (currentStep.id === 'duration') {
      updated.duration = option.id;
    } else if (currentStep.id === 'emotion') {
      updated.emotion = option.id;
    } else if (currentStep.id === 'familiarity') {
      updated.familiarity = option.id;
    } else if (currentStep.id === 'commitment') {
      updated.commitment = option.id;
    }

    setAnswers(updated);
  };

  const handleContinueChoice = () => {
    const selectedId = getCurrentStepSelectedId();
    if (!selectedId) {
      setSelectionError('Selecione uma opção acima para continuar.');
      return;
    }

    setSelectionError('');
    if (currentStepIdx < QUIZ_STEPS.length - 1) {
      setCurrentStepIdx((prev) => prev + 1);
    } else {
      setPhase('analyzing');
    }
  };

  const handleSubmitNames = (e: React.FormEvent) => {
    e.preventDefault();
    const userTrimmed = answers.userName.trim();
    const targetTrimmed = answers.targetName.trim();

    if (userTrimmed.length < 2 || targetTrimmed.length < 2) {
      setNameError('Informe pelo menos 2 letras para o seu nome e para a pessoa desejada.');
      return;
    }

    setNameError('');
    setCurrentStepIdx((prev) => prev + 1);
  };

  const handleBack = () => {
    if (currentStepIdx > 0) {
      setNameError('');
      setSelectionError('');
      setVideoError(false);
      setCurrentStepIdx((prev) => prev - 1);
    }
  };

  const currentSelectedId = getCurrentStepSelectedId();
  const countdownMinutes = String(Math.floor(countdownSeconds / 60)).padStart(2, '0');
  const countdownSecs = String(countdownSeconds % 60).padStart(2, '0');
  const formattedCountdown = `${countdownMinutes}:${countdownSecs}`;

  return (
    <div
      ref={containerRef}
      className="relative w-full min-w-0 overflow-hidden border border-white/10 bg-[#111115] p-4 sm:p-10 lg:p-12"
    >
      {phase === 'questions' && (
        <div>
          <div className="mb-5 flex items-center justify-between gap-2 border-b border-white/10 pb-3.5 sm:mb-8 sm:gap-4 sm:pb-5">
            <div className="flex items-center gap-2 text-xs text-[#A19E99] sm:gap-3 sm:text-sm">
              <span className="font-medium text-[#F5F2EB] tabular-nums">
                Etapa {String(currentStep.stepNumber).padStart(2, '0')} de{' '}
                {String(QUIZ_STEPS.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>Consulta Sigilosa</span>
            </div>

            <span className="text-xs font-semibold text-[#DC2626] tabular-nums sm:text-sm">
              {progressPercent}%
            </span>
          </div>

          <div
            className="mb-6 h-1 w-full bg-white/10 sm:mb-8"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progresso do questionário"
          >
            <div
              className="h-full bg-[#DC2626] transition-transform duration-200 ease-out origin-left"
              style={{transform: `scaleX(${progressPercent / 100})`}}
            />
          </div>

          <div className="max-w-3xl">
            <h3 className="font-display text-[1.6rem] font-semibold leading-[1.2] text-[#F5F2EB] sm:text-4xl sm:leading-tight [text-wrap:balance]">
              {currentStep.title}
            </h3>
            {currentStep.subtitle && (
              <p className="mt-2 text-sm leading-relaxed text-[#A19E99] sm:mt-3 sm:text-base">
                {currentStep.subtitle}
              </p>
            )}
          </div>

          {currentStep.type === 'choice' && currentStep.options && (
            <div className="mt-5 space-y-5 sm:mt-8 sm:space-y-6">
              <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
                {currentStep.options.map((option, index) => {
                  const isSelected = currentSelectedId === option.id;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectOption(option)}
                      className={`group flex flex-col border p-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] sm:p-5 ${
                        option.sublabel
                          ? 'min-h-[78px] justify-between sm:min-h-[92px]'
                          : 'min-h-[60px] justify-center sm:min-h-[68px]'
                      } ${
                        isSelected
                          ? 'border-[#DC2626] bg-[#DC2626]/15'
                          : 'border-white/10 bg-[#18181E] hover:border-[#DC2626]/60 hover:bg-[#1E1619]'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-3 sm:gap-4">
                        <span className="text-[15px] font-semibold leading-snug text-[#F5F2EB] sm:text-base">
                          {option.label}
                        </span>
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center border text-xs font-medium tabular-nums transition-colors duration-150 ${
                            isSelected
                              ? 'border-[#DC2626] bg-[#DC2626] text-white'
                              : 'border-white/15 text-[#A19E99] group-hover:border-[#DC2626] group-hover:text-[#F5F2EB]'
                          }`}
                        >
                          {isSelected ? (
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            String(index + 1).padStart(2, '0')
                          )}
                        </span>
                      </div>
                      {option.sublabel && (
                        <span className="mt-1.5 text-xs leading-relaxed text-[#A19E99] sm:mt-2.5 sm:text-sm">
                          {option.sublabel}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectionError && (
                <p role="alert" className="text-center text-sm font-medium text-[#F87171]">
                  {selectionError}
                </p>
              )}

              <div className="flex flex-col items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleContinueChoice}
                  className={`inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 px-10 py-3.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F2EB] sm:w-auto sm:min-w-[240px] whitespace-nowrap shrink-0 ${
                    currentSelectedId
                      ? 'bg-[#DC2626] text-white hover:bg-[#B91C1C]'
                      : 'border border-[#DC2626]/40 bg-[#1C1012] text-[#F5F2EB]/85 hover:border-[#DC2626] hover:bg-[#DC2626]/20'
                  }`}
                >
                  Continuar
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="text-center text-xs text-[#A19E99]">
                  {currentSelectedId
                    ? 'Opção selecionada · Clique em continuar para avançar'
                    : 'Escolha uma das opções acima e clique em continuar'}
                </span>
                {currentStepIdx > 0 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 px-5 py-2 text-sm font-medium text-[#A19E99] transition-colors duration-150 hover:text-[#F5F2EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Voltar
                  </button>
                )}
              </div>
            </div>
          )}

          {currentStep.type === 'info' && (
            <div className="mt-5 space-y-5 sm:mt-8 sm:space-y-6">
              {currentStep.imageUrl && (
                <div className="w-full">
                  <ResilientImage
                    src={currentStep.imageUrl}
                    fallbackSrc={currentStep.imageFallbackUrl}
                    alt={currentStep.imageAlt ?? currentStep.title}
                    fallbackTitle="Manual São Cipriano"
                    className="block h-auto w-full"
                  />
                </div>
              )}

              <div className="space-y-4 border border-[#DC2626]/30 bg-[#160B0D] p-4 sm:space-y-5 sm:p-8">
                <div className="space-y-3.5 sm:space-y-4">
                  {currentStep.body?.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 2
                          ? 'font-display text-xl font-bold leading-snug text-white sm:text-3xl'
                          : 'text-[15px] leading-relaxed text-[#F5F2EB]/90 sm:text-base'
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {currentStep.secrecyNotice && (
                  <div className="border border-[#DC2626]/70 bg-[#220C10] p-3.5 sm:p-5">
                    <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#DC2626]">
                      <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Regra obrigatória: segredo absoluto
                    </p>
                    <p className="mt-1.5 text-[13px] font-medium leading-relaxed text-white sm:mt-2 sm:text-sm">
                      {currentStep.secrecyNotice}
                    </p>
                  </div>
                )}

                {currentStep.highlights && currentStep.highlights.length > 0 && (
                  <ul className="grid gap-2.5 border-t border-white/10 pt-4 sm:grid-cols-3 sm:gap-3 sm:pt-5">
                    {currentStep.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 border border-white/10 bg-[#0A0A0D] p-3 text-xs font-medium leading-snug text-[#F5F2EB] sm:p-3.5 sm:text-sm"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex flex-col items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setVideoError(false);
                    setCurrentStepIdx((prev) => prev + 1);
                  }}
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-[#DC2626] px-10 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F2EB] sm:w-auto sm:min-w-[240px] whitespace-nowrap shrink-0"
                >
                  Continuar
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                {currentStepIdx > 0 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 px-5 py-2 text-sm font-medium text-[#A19E99] transition-colors duration-150 hover:text-[#F5F2EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Voltar
                  </button>
                )}
              </div>
            </div>
          )}

          {currentStep.type === 'video' && currentStep.videoUrl && (
            <div className="mt-5 space-y-5 sm:mt-8 sm:space-y-6">
              <div className="mx-auto aspect-[9/16] w-full max-w-[340px] overflow-hidden border border-[#DC2626]/35 bg-black sm:max-w-[380px]">
                {!videoError ? (
                  <video
                    key={currentStep.videoUrl}
                    poster={currentStep.videoPosterUrl}
                    controls
                    playsInline
                    preload="auto"
                    onTimeUpdate={(e) => {
                      const seconds = Math.floor(e.currentTarget.currentTime);
                      setVideoProgressSeconds((prev) => (seconds > prev ? seconds : prev));
                      if (e.currentTarget.currentTime >= 40) {
                        setVideoUnlocked(true);
                      }
                    }}
                    onEnded={() => {
                      setVideoProgressSeconds(40);
                      setVideoUnlocked(true);
                    }}
                    className="h-full w-full bg-black object-contain"
                  >
                    <source
                      src={currentStep.videoUrl}
                      type="video/mp4"
                      onError={
                        !currentStep.videoFallbackUrl
                          ? () => setVideoError(true)
                          : undefined
                      }
                    />
                    {currentStep.videoFallbackUrl && (
                      <source
                        src={currentStep.videoFallbackUrl}
                        type="video/mp4"
                        onError={() => setVideoError(true)}
                      />
                    )}
                    Seu navegador não suporta a reprodução de vídeo.
                  </video>
                ) : (
                  <div className="flex min-h-[260px] flex-col items-center justify-center gap-4 p-8 text-center">
                    <p className="text-sm text-[#A19E99]">
                      Não foi possível reproduzir o vídeo diretamente neste player.
                    </p>
                    <button
                      type="button"
                      onClick={() => setVideoError(false)}
                      className="min-h-[42px] border border-white/15 px-5 py-2 text-xs font-semibold text-[#F5F2EB] transition-colors hover:border-[#DC2626] hover:text-[#DC2626]"
                    >
                      Tentar carregar novamente
                    </button>
                  </div>
                )}
              </div>

              <div className="flex flex-col items-center justify-center gap-3 pt-2">
                {videoUnlocked ? (
                  <button
                    type="button"
                    onClick={() => setCurrentStepIdx((prev) => prev + 1)}
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-[#DC2626] px-10 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F2EB] sm:w-auto sm:min-w-[240px] whitespace-nowrap shrink-0"
                  >
                    Continuar
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <p className="text-center text-xs text-[#A19E99] tabular-nums">
                    Assista ao vídeo para liberar o botão continuar ({Math.max(0, 40 - videoProgressSeconds)}s restantes).
                  </p>
                )}
                {currentStepIdx > 0 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 px-5 py-2 text-sm font-medium text-[#A19E99] transition-colors duration-150 hover:text-[#F5F2EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Voltar
                  </button>
                )}
              </div>
            </div>
          )}

          {currentStep.type === 'social_proof' && currentStep.proofImages && (
            <div className="mt-5 space-y-5 sm:mt-8 sm:space-y-6">
              <div className="relative w-full min-w-0 overflow-hidden py-1">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-10 w-4 bg-gradient-to-r from-[#111115] to-transparent sm:w-12"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 z-10 w-4 bg-gradient-to-l from-[#111115] to-transparent sm:w-12"
                />

                <div
                  ref={marqueeTrackRef}
                  className="flex w-max items-stretch will-change-transform"
                >
                  {[0, 1].map((dupIdx) => (
                    <div
                      key={dupIdx}
                      ref={dupIdx === 0 ? marqueeGroupRef : undefined}
                      aria-hidden={dupIdx === 1}
                      className="flex shrink-0 items-stretch gap-3 pr-3 sm:gap-4 sm:pr-4"
                    >
                      {currentStep.proofImages!.map((proof, idx) => (
                        <div
                          key={`${dupIdx}-${proof.url}`}
                          className="flex h-[270px] w-[190px] shrink-0 items-center justify-center overflow-hidden border border-white/10 bg-[#0A0A0D] p-1.5 sm:h-[360px] sm:w-[260px] sm:p-2"
                        >
                          <ResilientImage
                            src={proof.url}
                            fallbackSrc={proof.fallbackUrl}
                            alt={dupIdx === 0 ? proof.alt : ''}
                            fallbackTitle={`Relato ${idx + 1}`}
                            className="h-full w-full object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentStepIdx((prev) => prev + 1)}
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-[#DC2626] px-10 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F2EB] sm:w-auto sm:min-w-[240px] whitespace-nowrap shrink-0"
                >
                  Continuar
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                {currentStepIdx > 0 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 px-5 py-2 text-sm font-medium text-[#A19E99] transition-colors duration-150 hover:text-[#F5F2EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Voltar
                  </button>
                )}
              </div>
            </div>
          )}

          {currentStep.type === 'names' && (
            <form onSubmit={handleSubmitNames} className="mt-8 space-y-6" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quiz-user-name"
                    className="mb-2 block text-sm font-medium text-[#F5F2EB]"
                  >
                    Seu primeiro nome
                  </label>
                  <input
                    id="quiz-user-name"
                    type="text"
                    value={answers.userName}
                    onChange={(e) => {
                      setNameError('');
                      setAnswers((prev) => ({...prev, userName: e.target.value}));
                    }}
                    placeholder="Ex.: Mariana"
                    className="min-h-[48px] w-full border border-white/15 bg-[#070709] px-4 py-3 text-base text-[#F5F2EB] placeholder:text-[#A19E99]/50 focus:border-[#DC2626] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quiz-target-name"
                    className="mb-2 block text-sm font-medium text-[#F5F2EB]"
                  >
                    Nome de quem você deseja
                  </label>
                  <input
                    id="quiz-target-name"
                    type="text"
                    value={answers.targetName}
                    onChange={(e) => {
                      setNameError('');
                      setAnswers((prev) => ({...prev, targetName: e.target.value}));
                    }}
                    placeholder="Ex.: Lucas"
                    className="min-h-[48px] w-full border border-white/15 bg-[#070709] px-4 py-3 text-base text-[#F5F2EB] placeholder:text-[#A19E99]/50 focus:border-[#DC2626] focus:outline-none"
                  />
                </div>
              </div>

              {nameError && (
                <p role="alert" className="text-center text-sm font-medium text-[#F87171]">
                  {nameError}
                </p>
              )}

              <div className="flex flex-col items-center justify-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-[#DC2626] px-10 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F2EB] sm:w-auto sm:min-w-[240px] whitespace-nowrap shrink-0"
                >
                  Continuar
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="text-center text-xs text-[#A19E99]">
                  Usado apenas para personalizar o seu relatório nesta página.
                </span>
                {currentStepIdx > 0 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 px-5 py-2 text-sm font-medium text-[#A19E99] transition-colors duration-150 hover:text-[#F5F2EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Voltar
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      )}

      {phase === 'analyzing' && (
        <div className="flex min-h-[340px] flex-col items-center justify-center py-12 text-center">
          <div className="mb-6 h-16 w-16 overflow-hidden border border-[#DC2626]/40">
            <ResilientImage
              src={sealImageSrc}
              alt="Selo carmesim do Manual São Cipriano"
              className="h-full w-full object-cover"
            />
          </div>
          <h3 className="font-display text-3xl font-semibold text-[#F5F2EB]">
            Estruturando seu resultado reservado
          </h3>
          <p className="mt-3 max-w-md text-base text-[#A19E99]">
            Cruzando suas respostas com os capítulos do Manual São Cipriano para indicar o protocolo mais direto.
          </p>
          <div className="mt-8 h-1 w-64 overflow-hidden bg-white/10">
            <div className="h-full w-full origin-left animate-[pulse_1.1s_ease-in-out_infinite] bg-[#DC2626]" />
          </div>
        </div>
      )}

      {phase === 'result' && (
        <div className="space-y-5 sm:space-y-8">
          <div className="border-b border-white/10 pb-3.5 text-center sm:pb-5">
            <span className="text-xs font-semibold text-[#DC2626] sm:text-sm">
              Manual São Cipriano · Condição Liberada
            </span>
          </div>

          <div className="mx-auto w-full max-w-xl">
            <div className="overflow-hidden border border-[#DC2626]/50 bg-[#160B0D]">
              <div className="flex items-center justify-between gap-2 bg-[#DC2626] px-4 py-2.5 text-white sm:gap-3 sm:px-5 sm:py-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider sm:gap-2 sm:text-xs">
                  <Clock className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                  Condição expira em
                </span>
                <span
                  aria-live="polite"
                  className="bg-black/30 px-2.5 py-1 text-sm font-extrabold tracking-wider tabular-nums sm:text-base"
                >
                  {formattedCountdown}
                </span>
              </div>

              <div className="w-full bg-[#0A0A0D]">
                <ResilientImage
                  src={RESULT_PRODUCT_IMAGE}
                  fallbackSrc={RESULT_PRODUCT_IMAGE_FALLBACK}
                  alt="Manual São Cipriano"
                  fallbackTitle="Manual São Cipriano"
                  className="block h-auto w-full"
                />
              </div>

              <div className="p-4 sm:p-7">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#DC2626] sm:text-xs">
                    Acesso Liberado Agora · Edição Completa
                  </p>
                  <h4 className="mt-1 font-display text-2xl font-semibold text-[#F5F2EB] sm:text-3xl">
                    Manual São Cipriano
                  </h4>
                </div>

                <ul className="mt-4 space-y-2 text-[13px] text-[#F5F2EB]/90 sm:mt-5 sm:space-y-2.5 sm:text-sm">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                    <span>Manual completo em PDF para celular e computador</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                    <span>Roteiro específico de 7 noites para conquista e reconquista</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                    <span>Bônus: Chaves de Proteção e Afastamento de Rivais</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                    <span>Garantia integral de 7 dias sem burocracia</span>
                  </li>
                </ul>

                <div className="mt-5 border-t border-white/10 pt-4 sm:mt-6 sm:pt-5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs text-[#A19E99] line-through tabular-nums sm:text-sm">
                      De R$ 97,00
                    </span>
                  </div>
                  <div className="mt-1">
                    <span className="block font-display text-4xl font-bold text-[#F5F2EB] tabular-nums sm:text-5xl">
                      R$ 19,90
                    </span>
                    <span className="mt-0.5 block text-xs font-medium text-[#A19E99] sm:mt-1 sm:text-sm">
                      Pagamento único
                    </span>
                  </div>

                  <a
                    href={CHECKOUT_URL}
                    target={
                      typeof window !== 'undefined' && window.self !== window.top
                        ? '_blank'
                        : undefined
                    }
                    rel="noopener noreferrer"
                    className="mt-4 flex min-h-[54px] w-full items-center justify-center gap-2 bg-[#DC2626] px-4 py-3.5 text-center text-[13px] font-extrabold uppercase leading-tight tracking-wide text-white transition-colors duration-150 hover:bg-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F2EB] sm:mt-5 sm:min-h-[56px] sm:gap-2.5 sm:px-5 sm:py-4 sm:text-sm"
                  >
                    <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Quero Receber Agora por R$ 19,90</span>
                  </a>

                  <div className="mt-4 border border-[#DC2626]/70 bg-[#220C10] p-3.5 text-left sm:mt-5 sm:p-5">
                    <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-white sm:text-sm">
                      <Lock className="h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                      Envio 100% sigiloso e imediato
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#F5F2EB] sm:mt-2 sm:text-sm">
                      O material completo é enviado imediatamente pelo seu{' '}
                      <span className="inline-flex items-center gap-1 font-bold text-white">
                        <WhatsAppIcon className="h-3.5 w-3.5 shrink-0 text-[#22C55E] sm:h-4 sm:w-4" />
                        WhatsApp
                      </span>{' '}
                      e pelo seu{' '}
                      <span className="inline-flex items-center gap-1 font-bold text-white">
                        <Mail className="h-3.5 w-3.5 shrink-0 text-[#DC2626] sm:h-4 sm:w-4" aria-hidden="true" />
                        E-mail
                      </span>
                      , com total discrição na entrega e na fatura.
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-3.5 sm:gap-2.5">
                      <div className="flex items-center gap-2 border border-white/15 bg-[#0A0A0D] px-2.5 py-2 sm:gap-2.5 sm:px-3 sm:py-2.5">
                        <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#22C55E] sm:h-5 sm:w-5" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white">WhatsApp</p>
                          <p className="text-[11px] text-[#A19E99]">Envio na hora</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 border border-white/15 bg-[#0A0A0D] px-2.5 py-2 sm:gap-2.5 sm:px-3 sm:py-2.5">
                        <Mail className="h-4 w-4 shrink-0 text-[#DC2626] sm:h-5 sm:w-5" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white">E-mail</p>
                          <p className="text-[11px] text-[#A19E99]">Acesso imediato</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-[#A19E99] sm:gap-4">
                    <span className="inline-flex items-center gap-1.5">
                      <Lock className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
                      Compra sigilosa
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
                      7 dias de garantia
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
