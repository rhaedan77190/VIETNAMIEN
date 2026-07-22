import React, { useState } from 'react';
import { MessageSquare, Shield, Sparkles, CheckCircle2, RotateCcw, Volume2, UserCheck, Flame } from 'lucide-react';
import { AudioButton } from './AudioButton';

export interface DialogueChoice {
  id: string;
  vietnameseText: string;
  frenchTranslation: string;
  fillersUsed: string[];
  pragmaticScore: number; // 0 to 100
  feedbackFr: string;
  isOptimal: boolean;
}

export interface DialogueTurn {
  turnNumber: number;
  speaker: string;
  roleTitle: string;
  vietnamesePrompt: string;
  frenchPromptTranslation: string;
  hanoiContext: string;
  choices: DialogueChoice[];
}

export interface CovertScenario {
  id: string;
  title: string;
  subtitle: string;
  stressLevel: 'HAUTE' | 'EXTRÊME' | 'MODÉRÉE';
  location: string;
  turns: DialogueTurn[];
}

export const COVERT_SCENARIOS_DATABASE: CovertScenario[] = [
  {
    id: 'scen-market',
    title: 'Bargainage Chợ Đồng Xuân',
    subtitle: 'Négociation à haute pression avec une vendeuse coriace d\'Hanoï',
    stressLevel: 'EXTRÊME',
    location: 'Chợ Đồng Xuân, Hanoï',
    turns: [
      {
        turnNumber: 1,
        speaker: 'Chị Bán Hàng',
        roleTitle: 'Vendeuse Expérimentée d\'Hanoï',
        vietnamesePrompt: 'Áo này 500 nghìn, không bớt đâu nhé! Mua thì lấy nhanh cho chị làm hàng.',
        frenchPromptTranslation: 'Cette chemise fait 500 000 dongs, pas de réduction du tout hein ! Si tu l\'achètes, prends-la vite que je fasse affaire.',
        hanoiContext: 'La vendeuse teste votre fermeté et votre niveau de vietnamien. L\'utilisation de particules est indispensable.',
        choices: [
          {
            id: 'c1',
            vietnameseText: 'Chị ơi, bớt cho em chút đi ạ! Em mua làm kỷ niệm mà, 350 nghìn được không chị nhỉ?',
            frenchTranslation: 'Ma sœur, faites-moi une petite réduction s\'il vous plaît ! Je l\'achète en souvenir, 350 000 dongs ce serait possible n\'est-ce pas ?',
            fillersUsed: ['chị ơi', 'ạ', 'nhỉ'],
            pragmaticScore: 100,
            feedbackFr: 'Parfait ! Vous associez la particule de politesse « ạ », le pronom de respect « chị », et l\'adoucisseur « nhỉ ». La vendeuse acceptera de négocier.',
            isOptimal: true
          },
          {
            id: 'c2',
            vietnameseText: 'Đắt quá! Tôi trả 200 nghìn thôi.',
            frenchTranslation: 'C\'est trop cher ! Je ne paye que 200 000 dongs.',
            fillersUsed: [],
            pragmaticScore: 20,
            feedbackFr: 'Erreur pragmatique majeure. Utiliser « tôi » au marché d\'Hanoï est perçu comme froid et agressif. Aucun filler nordique utilisé.',
            isOptimal: false
          },
          {
            id: 'c3',
            vietnameseText: 'Chém gió vừa thôi chị ơi, áo này xấu thế mà 500k à!',
            frenchTranslation: 'Arrête de chém gió (bluffer) ma sœur, cette chemise est tellement moche et elle coûte 500k ?!',
            fillersUsed: ['chém gió', 'chị ơi'],
            pragmaticScore: 60,
            feedbackFr: 'Utilisation amusante du filler slang « chém gió », mais ton trop familier susceptible de vexer la vendeuse.',
            isOptimal: false
          }
        ]
      },
      {
        turnNumber: 2,
        speaker: 'Chị Bán Hàng',
        roleTitle: 'Vendeuse Expérimentée d\'Hanoï',
        vietnamesePrompt: 'Thôi được rồi, nể em ăn nói ngọt ngào đấy nhé! 400 nghìn chốt luôn cho nhanh.',
        frenchPromptTranslation: 'Bon d\'accord, je te concède ça parce que tu parles avec douceur ! 400 000 dongs et on conclut vite.',
        hanoiContext: 'Elle a cédé sur le ton. C\'est le moment de valider poliment avec la particule finale « ạ ».',
        choices: [
          {
            id: 'c4',
            vietnameseText: 'Vâng, em cảm ơn chị nhiều ạ! Chị gói đẹp cho em nhé.',
            frenchTranslation: 'Oui, merci infiniment ma sœur ! Emballez-le moi joliment s\'il vous plaît.',
            fillersUsed: ['Vâng', 'ạ', 'nhé'],
            pragmaticScore: 100,
            feedbackFr: 'Maniement irréprochable de la politesse d\'Hanoï (« Vâng », « ạ », « nhé »). Accord conclu avec succès !',
            isOptimal: true
          },
          {
            id: 'c5',
            vietnameseText: 'Ừ, thế lấy đi.',
            frenchTranslation: 'Ouais, alors prends-le.',
            fillersUsed: ['Ừ'],
            pragmaticScore: 15,
            feedbackFr: 'Catastrophique. « Ừ » s\'utilise uniquement envers plus jeune que soi.',
            isOptimal: false
          }
        ]
      }
    ]
  },
  {
    id: 'scen-teahouse',
    title: 'Trà Đá Vỉa Hè & Chém Gió',
    subtitle: 'Discussion informelle autour d\'un thé glacé dans une ruelle de la vieille ville',
    stressLevel: 'MODÉRÉE',
    location: 'Phố Cổ, Hanoï',
    turns: [
      {
        turnNumber: 1,
        speaker: 'Bác Sáng',
        roleTitle: 'Habitué du salon de thé d\'Hanoï',
        vietnamesePrompt: 'Cậu nói tiếng Việt thạo đấy chứ nhỉ? Mới sang Hà Nội được lâu chưa?',
        frenchPromptTranslation: 'Tu parles couramment le vietnamien n\'est-ce pas ? Ça fait longtemps que tu es arrivé à Hanoï ?',
        hanoiContext: 'Conversation de rue décontractée mais nécessitant respect de l\'âge (Bác / Cậu).',
        choices: [
          {
            id: 't1',
            vietnameseText: 'Dạ, em mới sang được vài tháng thôi bác ạ. Tiếng Việt khó nhưng vui lắm chứ!',
            frenchTranslation: 'Oui, je ne suis arrivé que depuis quelques mois, mon oncle. Le vietnamien est difficile mais très passionnant !',
            fillersUsed: ['Dạ', 'bác ạ', 'chứ'],
            pragmaticScore: 100,
            feedbackFr: 'Excellente réponse. L\'ouverture « Dạ » et le respect « bác ạ » s\'accordent parfaitement avec le filler d\'affirmation « chứ ».',
            isOptimal: true
          },
          {
            id: 't2',
            vietnameseText: 'Tôi nói thạo lắm, anh không phải hỏi.',
            frenchTranslation: 'Je parle très couramment, pas besoin de demander.',
            fillersUsed: [],
            pragmaticScore: 10,
            feedbackFr: 'Très impoli. Rupture totale de l\'étiquette sociale d\'Hanoï.',
            isOptimal: false
          }
        ]
      }
    ]
  }
];

export const CovertDialogue: React.FC = () => {
  const [selectedScenarioIndex, setSelectedScenarioIndex] = useState<number>(0);
  const [currentTurnIndex, setCurrentTurnIndex] = useState<number>(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [submittedChoice, setSubmittedChoice] = useState<DialogueChoice | null>(null);
  const [totalPragmaticScore, setTotalPragmaticScore] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const scenario = COVERT_SCENARIOS_DATABASE[selectedScenarioIndex] || COVERT_SCENARIOS_DATABASE[0];
  const currentTurn = scenario.turns[currentTurnIndex] || scenario.turns[0];

  const handleChoiceSelect = (choice: DialogueChoice) => {
    setSelectedChoiceId(choice.id);
  };

  const handleSubmitAnswer = () => {
    if (!selectedChoiceId) return;
    const choice = currentTurn.choices.find(c => c.id === selectedChoiceId);
    if (choice) {
      setSubmittedChoice(choice);
      setTotalPragmaticScore(prev => prev + choice.pragmaticScore);
      if (currentTurnIndex + 1 >= scenario.turns.length) {
        setIsCompleted(true);
      }
    }
  };

  const handleResetScenario = () => {
    setCurrentTurnIndex(0);
    setSelectedChoiceId(null);
    setSubmittedChoice(null);
    setTotalPragmaticScore(0);
    setIsCompleted(false);
  };

  const handleNextTurn = () => {
    if (currentTurnIndex + 1 < scenario.turns.length) {
      setSelectedChoiceId(null);
      setSubmittedChoice(null);
      setCurrentTurnIndex(prev => prev + 1);
    } else {
      handleResetScenario();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Scenario Header */}
      <div className="bg-slate-950/90 border border-purple-500/40 rounded-3xl p-6 shadow-2xl space-y-4 glass-card-glow-purple">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-950 border border-purple-500/50 rounded-2xl text-purple-300">
              <Shield className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-purple-400 bg-purple-950 border border-purple-800 px-2.5 py-0.5 rounded-full">
                Moteur R3 — Infiltration Pragmatique Clandestine
              </span>
              <h2 className="text-xl font-black text-slate-100 mt-1">{scenario.title}</h2>
              <p className="text-xs text-slate-400">{scenario.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono font-bold px-3 py-1 bg-rose-950 text-rose-300 rounded-xl border border-rose-800">
              Pression Pragmatique : {scenario.stressLevel}
            </span>
          </div>
        </div>

        {/* Scenario Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {COVERT_SCENARIOS_DATABASE.map((sc, idx) => (
            <button
              key={sc.id}
              onClick={() => {
                setSelectedScenarioIndex(idx);
                handleResetScenario();
              }}
              className={`p-3 rounded-2xl border text-left transition-all cursor-pointer font-semibold text-xs flex items-center justify-between shadow-sm ${
                selectedScenarioIndex === idx
                  ? 'bg-purple-950 border-purple-400 text-purple-200 font-bold ring-1 ring-purple-500/40 scale-[1.01]'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-850'
              }`}
            >
              <div>
                <span className="block font-bold text-slate-200">{sc.title}</span>
                <span className="text-[10px] text-slate-400 font-mono">{sc.location}</span>
              </div>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-slate-950 rounded text-purple-300 border border-purple-900">
                {sc.turns.length} tours
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Roleplay Dialogue Interaction Panel */}
      <div className="bg-slate-900/90 border border-purple-900/80 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-purple-400" />
            <span className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono">
              Tour {currentTurn.turnNumber} / {scenario.turns.length} — {currentTurn.speaker} ({currentTurn.roleTitle})
            </span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-900">
            Fillers Authentiques : chém gió, ạ, nhỉ, chứ, nhé
          </span>
        </div>

        {/* Interlocutor Prompt Bubble */}
        <div className="bg-slate-950/90 border border-purple-800/80 rounded-2xl p-5 space-y-3 shadow-inner">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400">
              🗣️ {currentTurn.speaker} s'adresse à vous :
            </span>
            <AudioButton text={currentTurn.vietnamesePrompt} size="sm" showSpeedToggles={true} />
          </div>

          <p className="text-lg font-black text-rose-200 leading-relaxed">
            "{currentTurn.vietnamesePrompt}"
          </p>

          <p className="text-xs text-slate-400 italic font-mono border-t border-slate-800/80 pt-2">
            "{currentTurn.frenchPromptTranslation}"
          </p>

          <div className="bg-purple-950/40 border border-purple-800/50 rounded-xl p-3 text-xs space-y-1">
            <span className="text-purple-300 font-bold text-[10px] uppercase block">
              💡 Contexte d'Infiltration & Etiquette Hanoï :
            </span>
            <p className="text-slate-300">{currentTurn.hanoiContext}</p>
          </div>
        </div>

        {/* User Response Choice Selector */}
        {!submittedChoice ? (
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
              Choisissez votre réplique pragmatique avec fillers :
            </span>

            <div className="space-y-3">
              {currentTurn.choices.map(c => {
                const isSelected = selectedChoiceId === c.id;
                return (
                  <div
                    key={c.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleChoiceSelect(c)}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        handleChoiceSelect(c);
                      }
                    }}
                    className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer space-y-2 shadow-sm ${
                      isSelected
                        ? 'bg-purple-950 border-purple-400 text-purple-100 shadow-md ring-2 ring-purple-500/50 scale-[1.005]'
                        : 'bg-slate-950/90 border-slate-800 text-slate-300 hover:border-purple-700 hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <p className="text-sm font-bold text-slate-100">"{c.vietnameseText}"</p>
                      <AudioButton text={c.vietnameseText} size="sm" showSpeedToggles={false} />
                    </div>

                    <p className="text-xs text-slate-400 italic">"{c.frenchTranslation}"</p>

                    {c.fillersUsed.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1 font-mono text-[10px]">
                        <span className="text-slate-500 font-bold">Fillers :</span>
                        {c.fillersUsed.map((f, fIdx) => (
                          <span key={fIdx} className="px-1.5 py-0.5 bg-purple-900/60 border border-purple-700 text-purple-200 rounded">
                            {f}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              onClick={handleSubmitAnswer}
              disabled={!selectedChoiceId}
              className="w-full py-4 bg-gradient-to-r from-purple-500 to-rose-500 hover:from-purple-400 hover:to-rose-400 disabled:opacity-40 text-slate-950 font-black text-sm rounded-2xl transition-all cursor-pointer shadow-lg flex items-center justify-center space-x-2"
            >
              <span>Valider ma réplique pragmatique ➔</span>
            </button>
          </div>
        ) : (
          /* Feedback Card */
          <div className="bg-slate-950 border border-purple-500/50 rounded-2xl p-6 space-y-4 shadow-xl animate-fade-in">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                {submittedChoice.isOptimal ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                ) : (
                  <Flame className="w-6 h-6 text-amber-400" />
                )}
                <span className="text-base font-black text-slate-100">
                  {submittedChoice.isOptimal ? 'Réplique Pragmatique Optimale !' : 'Réplique Sub-optimale'}
                </span>
              </div>

              <span className="text-sm font-black font-mono px-3 py-1 bg-purple-950 border border-purple-700 text-purple-200 rounded-xl">
                Score Pragmatique : {submittedChoice.pragmaticScore} / 100
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-semibold">
              {submittedChoice.feedbackFr}
            </p>

            <button
              onClick={handleNextTurn}
              className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-sm rounded-xl transition-all cursor-pointer shadow-md hover:scale-[1.005]"
            >
              {currentTurnIndex + 1 < scenario.turns.length ? 'Continuer le dialogue ➔' : 'Recommencer le scénario 🔄'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CovertDialogue;
