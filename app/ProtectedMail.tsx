import MailIcon from "@material-symbols/svg-400/rounded/mail.svg?react";
import { useEffect, useRef } from "react";

interface ProtectedEmailProps {
  mail: string;
  className?: string;
}

export function ProtectedEmail({ mail, className }: ProtectedEmailProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (linkRef.current) {
      const email = atob(mail);
      linkRef.current.href = `mailto:${email}`;
      linkRef.current.querySelector(".email-text")!.textContent = email;
    }
  }, []);

  return (
    <a ref={linkRef} className={className}>
      <MailIcon className="min-w-4 h-fit w-4 inline mr-1" />
      <span className="email-text">
        <noscript>Enable JavaScript to get e-mail address.</noscript>
      </span>
    </a>
  );
}
