"use client";

import { CalendarDays } from "lucide-react";
import { Fragment, useId, useRef } from "react";
import type { ChangeEvent, MouseEvent } from "react";

import { HERO_COPY } from "@/constants/landing/hero";
import { INTENT_EXAMPLES } from "@/constants/landing/intent";
import { COUNTDOWN_FIELD_KEYS } from "@/constants/templates/countdown/definition";
import { LIFE_FIELD_KEYS } from "@/constants/templates/life-calendar/definition";
import type { IntentFieldProps } from "@/types/landing/hero";

function openPicker(event: MouseEvent<HTMLInputElement>) {
  try {
    event.currentTarget.showPicker();
  } catch {
    event.currentTarget.focus();
  }
}

export function IntentField({
  value,
  intent,
  pendingSubmit,
  error,
  onChange,
  onSubmit,
  onExample,
}: IntentFieldProps) {
  const id = useId();
  const echoId = `${id}-echo`;
  const input = useRef<HTMLInputElement>(null);
  const echo = error ?? (value.trim() ? intent.echo : HERO_COPY.sampleEcho);
  const pickerValue = intent.params[LIFE_FIELD_KEYS.birthDate] ?? intent.params[COUNTDOWN_FIELD_KEYS.target] ?? "";

  function focusField() {
    input.current?.focus();
    input.current?.select();
  }

  function handlePick(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.value) {
      onExample(event.target.value);
    }
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="flex flex-col gap-3"
    >
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[26px] leading-[1.2] font-normal sm:text-[28px]">
        <label htmlFor={id} className="shrink-0 text-lp-ink">
          {intent.label}
        </label>
        <span className="relative flex min-w-[min(100%,13ch)] flex-1 items-center border-b border-lp-line transition-[border-color,box-shadow] duration-150 focus-within:border-lp-signal focus-within:shadow-[0_1px_0_0_var(--lp-signal)]">
          <input
            ref={input}
            id={id}
            name="intent"
            type="text"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder={HERO_COPY.placeholder}
            aria-describedby={echoId}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
            className="w-full min-w-0 bg-transparent py-1 text-lp-ink outline-none placeholder:text-lp-ink-3"
          />
          <span className="relative grid size-11 shrink-0 place-items-center rounded-full text-lp-ink-2 has-focus-visible:outline-2 has-focus-visible:outline-lp-focus pointer-fine:hover:text-lp-ink">
            <CalendarDays aria-hidden="true" className="size-5" />
            <input
              type="date"
              value={pickerValue}
              onChange={handlePick}
              onClick={openPicker}
              aria-label={HERO_COPY.datePicker}
              className="absolute inset-0 size-full cursor-pointer opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:size-full [&::-webkit-calendar-picker-indicator]:cursor-pointer"
            />
          </span>
        </span>
      </div>
      <p id={echoId} aria-live="polite" className="text-[13px] leading-normal text-lp-ink-2">
        {echo}
        {pendingSubmit && !error ? `${HERO_COPY.separator}${HERO_COPY.submitHint}` : null}
        {HERO_COPY.separator}
        <button
          type="button"
          onClick={focusField}
          className="rounded-sm text-lp-ink underline decoration-lp-line underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lp-focus pointer-fine:hover:decoration-lp-ink"
        >
          {HERO_COPY.change}
        </button>
      </p>
      <p className="flex flex-wrap items-center gap-x-1 text-[13px] leading-normal text-lp-ink-2">
        <span className="mr-1">{HERO_COPY.examplesLabel}</span>
        {INTENT_EXAMPLES.map((example, index) => (
          <Fragment key={example}>
            {index > 0 ? <span aria-hidden="true">{HERO_COPY.dot}</span> : null}
            <button
              type="button"
              onClick={() => onExample(example)}
              className="-my-2 rounded-sm px-1 py-2 font-mono text-lp-ink-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-lp-focus pointer-fine:hover:text-lp-ink"
            >
              {example}
            </button>
          </Fragment>
        ))}
      </p>
    </form>
  );
}
