import React from 'react';
import {blockSize} from '../lib/practiceSet';
import { StudyTools } from './study-tools/StudyTools';
import { useLessonContent } from '../content/useLessonContent';
import { getContentStatusLabel } from '../lib/learning';
import { Lesson, Topic } from '../types';
import { ArrowLeft, BookOpen, Play, Clock3, Target, CheckCircle2 } from 'lucide-react';
import { LessonReading } from './LessonReading';

interface LessonViewProps {
  readingOnly?: boolean;
  onStudy:()=>void;
  lesson: Lesson;
  topic?: Topic;
  questionCount: number;
  bestScore?: number;
  latestScore?: number;
  isCompleted: boolean;
  passThreshold: number;
  recoverySummary?: string;
  recoveryTargetTitle?: string;
  onBack: () => void;
  onStartExercises: () => void;
  onNextLesson?: () => void;
}

// Tela de teoria: recebe metadados da licao por props e carrega o corpo Markdown sob demanda.
export const LessonView: React.FC<LessonViewProps> = ({
  readingOnly = false,
  onStudy,
  lesson,
  topic,
  questionCount,
  bestScore,
  latestScore,
  isCompleted,
  passThreshold,
  recoverySummary,
  recoveryTargetTitle,
  onBack,
  onStartExercises,
  onNextLesson,
}) => {
  const { content, isLoading } = useLessonContent(lesson.id);
  // Diferencia "revisar base" de "refazer a propria licao para destravar".
  const distinctSummary = lesson.summary.replace(/\.$/,'').trim() !== lesson.goals.join(' ').replace(/\.$/,'').trim();
  const isRecoveryRetryStep = Boolean(recoverySummary && recoveryTargetTitle === lesson.title);

  return (
    <div className="expo-lesson max-w-6xl mx-auto px-3 py-2 sm:p-6">
      <StudyTools key={lesson.id} scope={`teoria:${lesson.id}`}/>
      <div className="flex justify-between items-center gap-3 text-xs sm:text-base mb-4 sm:mb-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 font-bold uppercase hover:underline"
        >
          <ArrowLeft size={20} />
          Voltar aos Tópicos
        </button>

        {!readingOnly && onNextLesson && (
          <button 
            onClick={onNextLesson}
            className="flex items-center gap-2 font-bold uppercase hover:underline"
          >
            Próxima Lição
            <ArrowLeft size={20} className="rotate-180" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 min-w-0">
          <div className="brutal-border p-4 sm:p-8 bg-white mb-5 sm:mb-8">
            <div className="flex items-center gap-2 text-brand-dark mb-4">
              <BookOpen size={20} />
              <span className="font-bold uppercase text-xs tracking-widest">Teoria</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl uppercase mb-5 leading-none">{lesson.title}</h1>
            {topic && (
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="brutal-border bg-brand px-3 py-1 text-[10px] font-bold uppercase">{topic.title}</span>
                <span className="brutal-border bg-white px-3 py-1 text-[10px] font-bold uppercase">{topic.stage}</span>
                <span className="brutal-border bg-white px-3 py-1 text-[10px] font-bold uppercase">
                  {lesson.estimatedMinutes} min
                </span>
                <span className="brutal-border bg-white px-3 py-1 text-[10px] font-bold uppercase">
                  {questionCount} exercícios
                </span>
                <span className="brutal-border bg-white px-3 py-1 text-[10px] font-bold uppercase">
                  {getContentStatusLabel(lesson.status)}
                </span>
              </div>
            )}
            
            <div className="flex flex-wrap gap-3 mb-7 text-sm">
              <button onClick={onStudy} className="brutal-btn bg-brand">Treinar por etapas</button>
              {!readingOnly && <button onClick={onStartExercises} className="brutal-btn bg-white">Questões da aula</button>}
            </div>
            {!readingOnly&&questionCount>blockSize&&<p className="mb-6 text-sm">A prática reúne {blockSize} das {questionCount} questões por vez. Salve o resultado para começar outro bloco na próxima visita.</p>}
            {isLoading ? (
              <div className="space-y-4">
                <div className="h-6 w-2/3 bg-dark/10 brutal-border" />
                <div className="h-4 w-full bg-dark/10 brutal-border" />
                <div className="h-4 w-11/12 bg-dark/10 brutal-border" />
                <div className="h-4 w-10/12 bg-dark/10 brutal-border" />
                <div className="h-4 w-9/12 bg-dark/10 brutal-border" />
              </div>
            ) : (
              // Fallback para summary garante tela util mesmo se a licao ainda nao tiver corpo gerado.
              <LessonReading key={lesson.id} lessonId={lesson.id} topic={lesson.topicId} title={lesson.title} content={content || lesson.summary} />
            )}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-24 flex flex-col gap-6">
            {readingOnly ? (
              <div className="brutal-border p-6 bg-white">
                <h3 className="font-display text-2xl uppercase mb-2">Leitura livre</h3>
                <p>Você pode ler e treinar aqui. Para fazer a avaliação, conclua a lição anterior do tópico.</p>
                <button className="brutal-btn bg-brand mt-4" onClick={onBack}>Ver sequência</button>
              </div>
            ) : <div className="brutal-border p-6 bg-brand">
              <h3 className="font-display text-2xl uppercase mb-2">Pronto para praticar?</h3>
              <p className="font-medium mb-6">
                {recoverySummary
                  ? `${recoverySummary}${recoveryTargetTitle && !isRecoveryRetryStep ? ` Primeiro passo: ${recoveryTargetTitle}.` : ''}`
                  : 'Responda às questões da aula e compare seu raciocínio com a resolução.'}
              </p>
              <button 
                onClick={onStartExercises}
                className="brutal-btn bg-dark text-white w-full flex items-center justify-center gap-2"
              >
                {isRecoveryRetryStep ? 'Refazer para destravar' : recoverySummary ? 'Iniciar recuperação' : 'Começar Exercícios'}
                <Play size={18} />
              </button>
            </div>}

            <div className="brutal-border p-6 bg-white">
              <h4 className="font-bold uppercase text-xs mb-4 opacity-50">Resumo da Lição</h4>
              <div className="grid gap-3 text-sm">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand brutal-border">
                    <Clock3 size={16} />
                  </div>
                  <div>
                    <p className="font-bold uppercase text-[10px] opacity-50">Tempo estimado</p>
                    <p className="font-medium">{lesson.estimatedMinutes} minutos</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white brutal-border">
                    <Target size={16} />
                  </div>
                  <div>
                    <p className="font-bold uppercase text-[10px] opacity-50">Objetivos</p>
                    <p className="font-medium">{lesson.goals.join(' · ')}</p>
                  </div>
                </div>
                {distinctSummary && <div className="flex items-center gap-3">
                  <div className="p-2 bg-white brutal-border">
                    <BookOpen size={16} />
                  </div>
                  <div>
                    <p className="font-bold uppercase text-[10px] opacity-50">Resumo</p>
                    <p className="font-medium">{lesson.summary}</p>
                  </div>
                </div>}
                <div className="flex items-center gap-3">
                  <div className={`p-2 brutal-border ${isCompleted ? 'bg-brand' : 'bg-white'}`}>
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <p className="font-bold uppercase text-[10px] opacity-50">Status</p>
                    <p className="font-medium">
                      {isCompleted
                        ? `Aprovada para avanço · corte ${passThreshold}%`
                        : typeof latestScore === 'number'
                          ? `Em revisão · última tentativa ${latestScore}%`
                          : readingOnly ? 'Leitura livre' : 'Teoria pronta para prática'}
                      {typeof bestScore === 'number' ? ` · Melhor nota ${bestScore}%` : ''}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="brutal-border p-6 bg-white">
              <h4 className="font-bold uppercase text-xs mb-4 opacity-50">Dificuldade</h4>
              <div className="flex gap-2 flex-wrap">
                {['Fácil', 'Médio', 'Difícil'].map(d => (
                  <span 
                    key={d}
                    className={`px-2 py-1 text-[10px] font-bold brutal-border ${
                      lesson.difficulty === d ? 'bg-dark text-white' : 'bg-white'
                    }`}
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
