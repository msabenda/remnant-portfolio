'use client';

import { useEffect, useState } from 'react';

/** Types and deletes each role in turn. Screen readers get the full list once. */
export function TypedRoles({ roles }: { roles: readonly string[] }) {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let role = 0, length = roles[0].length, deleting = true, timer = 0;
    const step = () => {
      const word = roles[role];
      length += deleting ? -1 : 1;
      setText(word.slice(0, length));
      let delay = deleting ? 32 : 70;
      if (!deleting && length === word.length) { deleting = true; delay = 1900; }
      else if (deleting && length === 0) { deleting = false; role = (role + 1) % roles.length; delay = 380; }
      timer = window.setTimeout(step, delay);
    };
    timer = window.setTimeout(step, 2400);
    return () => window.clearTimeout(timer);
  }, [roles]);

  return <p className="hero-typed">
    <span className="sr-only">{roles.join(', ')}</span>
    <span aria-hidden="true"><span className="prompt">&gt;</span>{text}<span className="caret"/></span>
  </p>;
}
