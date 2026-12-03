"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import type { HomeContent } from "../content";
import { faroEvent } from "@/lib/faro";

type Chat = HomeContent["claude"]["chat"];

/** Fases de una conversación: vacía, escribiendo, herramienta trabajando, respondiendo, terminada. */
const Phase = { Empty: 0, Typing: 1, Tool: 2, Answer: 3, Done: 4 } as const;
type Phase = (typeof Phase)[keyof typeof Phase];

const TYPE_MS = 32;
const TOOL_MS = 1100;
const ITEM_MS = 0.28;

/**
 * Conversación con Claude que se escribe sola y muestra una herramienta del conector de
 * Ulpiano. Se reproduce al entrar en pantalla; las preguntas de ejemplo la vuelven a lanzar.
 * El HTML del servidor trae la primera conversación completa.
 */
export default function ChatDemo({ chat }: { chat: Chat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [ci, setCi] = useState(0);
  const [phase, setPhase] = useState<Phase>(Phase.Done);
  const [typed, setTyped] = useState(chat.conversations[0].question.length);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const play = useCallback(
    (index: number) => {
      clearTimers();
      const conv = chat.conversations[index];
      setCi(index);
      if (reduce) {
        setTyped(conv.question.length);
        setPhase(Phase.Done);
        return;
      }
      setTyped(0);
      setPhase(Phase.Typing);
      const n = conv.question.length;
      for (let i = 1; i <= n; i++) {
        timers.current.push(setTimeout(() => setTyped(i), i * TYPE_MS));
      }
      const afterTyping = n * TYPE_MS + 250;
      timers.current.push(setTimeout(() => setPhase(Phase.Tool), afterTyping));
      timers.current.push(setTimeout(() => setPhase(Phase.Answer), afterTyping + TOOL_MS));
      const items = (conv.answerItems?.length ?? 0) + (conv.answerOutro ? 1 : 0) + 1;
      timers.current.push(
        setTimeout(() => setPhase(Phase.Done), afterTyping + TOOL_MS + items * ITEM_MS * 1000 + 300)
      );
    },
    [chat.conversations, reduce]
  );

  // Hasta que se ve, el chat queda vacío (está fuera de pantalla: no hay salto visible).
  useEffect(() => {
    if (!reduce) setPhase(Phase.Empty);
    return clearTimers;
  }, [reduce]);

  useEffect(() => {
    if (inView) play(0);
  }, [inView, play]);

  const conv = chat.conversations[ci];
  const showAnswer = phase >= Phase.Answer;
  const animateItems = phase === Phase.Answer;

  return (
    <div className="hm-chat" ref={ref}>
      <div className="hm-chat__bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{chat.appLabel}</span>
      </div>

      <div className="hm-chat__body" aria-hidden="true">
        {phase >= Phase.Typing ? (
          <div className="hm-msg-user">
            {conv.question.slice(0, typed)}
            {phase === Phase.Typing ? <span className="hm-caret" /> : null}
          </div>
        ) : null}

        {phase >= Phase.Tool ? (
          <m.div
            className="hm-tool"
            initial={phase === Phase.Tool ? { opacity: 0, y: 6 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {phase === Phase.Tool ? <span className="hm-spin" /> : <Check size={13} strokeWidth={3} />}
            {phase === Phase.Tool ? chat.toolRunning : chat.toolDone}
            <code>{conv.tool}</code>
          </m.div>
        ) : null}

        {showAnswer ? (
          <div className="hm-answer">
            <m.p
              initial={animateItems ? { opacity: 0, y: 6 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {conv.answerIntro}
            </m.p>
            {conv.answerItems ? (
              <ul>
                {conv.answerItems.map((item, i) => (
                  <m.li
                    key={item}
                    initial={animateItems ? { opacity: 0, y: 6 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: (i + 1) * ITEM_MS }}
                  >
                    {item}
                  </m.li>
                ))}
              </ul>
            ) : null}
            {conv.answerOutro ? (
              <m.p
                className="hm-answer__outro"
                initial={animateItems ? { opacity: 0, y: 6 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: ((conv.answerItems?.length ?? 0) + 1) * ITEM_MS }}
              >
                {conv.answerOutro}
              </m.p>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="hm-chat__picker">
        <p className="hm-chat__picker-label" id="chat-picker-label">
          {chat.pickLabel}
        </p>
        <div className="hm-chat__chips" role="group" aria-labelledby="chat-picker-label">
          {chat.conversations.map((c, i) => (
            <button
              key={c.id}
              type="button"
              className="hm-chat__chip"
              aria-pressed={i === ci}
              onClick={() => {
                play(i);
                faroEvent("demo_chat_claude", { pregunta: c.id });
              }}
            >
              {c.question}
            </button>
          ))}
        </div>
        <p className="hm-chat__note">{chat.note}</p>
      </div>
    </div>
  );
}
