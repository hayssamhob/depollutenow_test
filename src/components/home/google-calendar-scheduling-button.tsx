'use client';

import { useEffect, useRef } from "react";

const SCHEDULING_SCRIPT_SRC =
  "https://calendar.google.com/calendar/scheduling-button-script.js";
const SCHEDULING_STYLESHEET_HREF =
  "https://calendar.google.com/calendar/scheduling-button-script.css";
const SCHEDULING_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2gLdfUR8t0ATMWf0kSyzkMG3joPotO1QpbtPx4N_u00B0_MSm_IR32d6QSZtE6CEuyvU7uK_Su?gv=true";

declare global {
  interface Window {
    calendar?: {
      schedulingButton: {
        load: (config: {
          url: string;
          color?: string;
          label?: string;
          target: HTMLElement;
        }) => void;
      };
    };
  }
}

export function GoogleCalendarSchedulingButton() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isButtonLoadedRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const ensureStylesheet = () => {
      if (
        !document.querySelector(
          'link[data-calendar-scheduling-stylesheet="true"]'
        )
      ) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = SCHEDULING_STYLESHEET_HREF;
        link.setAttribute("data-calendar-scheduling-stylesheet", "true");
        document.head.appendChild(link);
      }
    };

    const initializeButton = () => {
      if (
        window.calendar?.schedulingButton &&
        containerRef.current &&
        !isButtonLoadedRef.current
      ) {
        containerRef.current.innerHTML = "";
        window.calendar.schedulingButton.load({
          url: SCHEDULING_URL,
          color: "#039BE5",
          label: "Book an appointment",
          target: containerRef.current,
        });
        isButtonLoadedRef.current = true;
      }
    };

    ensureStylesheet();

    if (window.calendar?.schedulingButton) {
      initializeButton();
      return () => {
        if (containerRef.current) {
          containerRef.current.innerHTML = "";
        }
        isButtonLoadedRef.current = false;
      };
    }

    let script = document.querySelector<HTMLScriptElement>(
      'script[data-calendar-scheduling-script="true"]'
    );

    if (!script) {
      script = document.createElement("script");
      script.src = SCHEDULING_SCRIPT_SRC;
      script.async = true;
      script.setAttribute("data-calendar-scheduling-script", "true");
      document.body.appendChild(script);
    }

    const handleLoad = () => {
      script?.removeEventListener("load", handleLoad);
      initializeButton();
    };

    script.addEventListener("load", handleLoad);

    return () => {
      script?.removeEventListener("load", handleLoad);
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
      isButtonLoadedRef.current = false;
    };
  }, []);

  return <div ref={containerRef} />;
}
