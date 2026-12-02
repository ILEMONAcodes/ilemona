import { profile } from "@/data/profile";

export function WhatsAppLink({ floating = false }: { floating?: boolean }) {
  return (
    <a
      href={profile.links.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={floating ? "Message Solomon on WhatsApp" : undefined}
      className={`whatsapp-link ${floating ? "whatsapp-link-floating" : "px-5 py-3"}`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="currentColor">
        <path d="M12.02 2a9.94 9.94 0 0 0-8.57 14.99L2 22l5.14-1.34A9.98 9.98 0 1 0 12.02 2Zm0 18.3a8.28 8.28 0 0 1-4.22-1.16l-.3-.18-3.05.8.82-2.97-.2-.31a8.3 8.3 0 1 1 6.95 3.82Zm4.56-6.19c-.25-.13-1.47-.73-1.7-.81-.22-.08-.39-.13-.55.12-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06a6.83 6.83 0 0 1-2-1.24 7.57 7.57 0 0 1-1.38-1.72c-.14-.25-.01-.38.11-.5.11-.11.25-.29.38-.43.12-.14.16-.25.24-.41.09-.17.05-.31-.02-.44-.06-.12-.56-1.36-.77-1.86-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07s.89 2.4 1.02 2.56c.12.17 1.75 2.68 4.25 3.76.6.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.07.14-1.17-.06-.11-.23-.17-.48-.3Z" />
      </svg>
      {!floating && "Message on WhatsApp"}
    </a>
  );
}
