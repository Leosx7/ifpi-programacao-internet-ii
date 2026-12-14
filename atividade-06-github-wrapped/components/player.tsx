"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { slides, labels } from "@/lib/slides";
import styles from "./wrapped.module.css";

const DURATION = 7000;
export function Player({
  children,
  usuario,
}: {
  children: React.ReactNode;
  usuario: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const index = slides.findIndex((s) => pathname === `/${usuario}/${s}`);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState({ index: -1, value: 0 });
  const clock = useRef({ index: -1, elapsed: 0 });
  useEffect(() => {
    if (index < 0) return;
    if (clock.current.index !== index) clock.current = { index, elapsed: 0 };
    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      const delta = now - last;
      last = now;
      if (paused || document.hidden || index === slides.length - 1) return;
      clock.current.elapsed += delta;
      setProgress({
        index,
        value: Math.min(100, (clock.current.elapsed / DURATION) * 100),
      });
      if (clock.current.elapsed >= DURATION) {
        clearInterval(timer);
        router.push(`/${usuario}/${slides[index + 1]}`, { scroll: false });
      }
    }, 80);
    return () => clearInterval(timer);
  }, [index, paused, router, usuario]);
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (
        index < 0 ||
        document.querySelector("dialog[open]") ||
        (e.target as HTMLElement).closest(
          'input,textarea,select,[contenteditable="true"]',
        )
      )
        return;
      if (e.key === "ArrowRight" && index < slides.length - 1) {
        e.preventDefault();
        router.push(`/${usuario}/${slides[index + 1]}`, { scroll: false });
      }
      if (e.key === "ArrowLeft" && index > 0) {
        e.preventDefault();
        router.push(`/${usuario}/${slides[index - 1]}`, { scroll: false });
      }
      if (
        e.code === "Space" &&
        !(e.target as HTMLElement).closest("button,a")
      ) {
        e.preventDefault();
        setPaused((v) => !v);
      }
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [index, router, usuario]);
  return (
    <div className={styles.player} data-testid="story-player">
      <nav aria-label="Telas da retrospectiva" className={styles.progress}>
        {slides.map((s, i) => (
          <Link
            key={s}
            href={`/${usuario}/${s}`}
            scroll={false}
            aria-label={labels[i]}
            aria-current={index === i ? "step" : undefined}
          >
            <span
              style={{
                width: `${i < index || (i === index && i === slides.length - 1) ? 100 : i === index && progress.index === index ? progress.value : 0}%`,
              }}
            />
          </Link>
        ))}
      </nav>
      <div aria-live="polite">{children}</div>
      <nav className={styles.controls} aria-label="Controles do player">
        {index > 0 ? (
          <Link href={`/${usuario}/${slides[index - 1]}`} scroll={false}>
            ← Anterior
          </Link>
        ) : (
          <Link href={`/${usuario}`}>← Capa</Link>
        )}
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-pressed={paused}
        >
          {paused ? "▶ Continuar" : "Ⅱ Pausar"}
        </button>
        {index < slides.length - 1 && index >= 0 ? (
          <Link href={`/${usuario}/${slides[index + 1]}`} scroll={false}>
            Próxima →
          </Link>
        ) : (
          <Link
            href={`/${usuario}/compartilhar`}
            scroll={false}
            prefetch={false}
          >
            Compartilhar ↗
          </Link>
        )}
      </nav>
      <p className={styles.meta}>
        ← → para navegar · espaço para pausar · 7 segundos por tela
      </p>
    </div>
  );
}

export function ShareDialog({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-label="Compartilhar retrospectiva"
      onCancel={(e) => {
        e.preventDefault();
        router.back();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) router.back();
      }}
    >
      <button
        className="button secondary close"
        onClick={() => router.back()}
        aria-label="Fechar compartilhamento"
      >
        ✕
      </button>
      {children}
    </dialog>
  );
}

// Somente a mutação de visualização sai do navegador. Métricas e banco são lidos no servidor.
export function ViewRecorder({ username }: { username: string }) {
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    const key = `wrapped-view-${username}`;
    try {
      if (sessionStorage.getItem(key)) return;
    } catch {}
    sent.current = true;
    fetch(`/api/wrapped/${encodeURIComponent(username)}/view`, {
      method: "POST",
    })
      .then((response) => {
        if (response.ok) {
          try {
            sessionStorage.setItem(key, "1");
          } catch {}
        } else {
          sent.current = false;
        }
      })
      .catch(() => {
        sent.current = false;
      });
  }, [username]);
  return null;
}
