/**
 * Brand glyphs Lucide doesn't ship. Same stroke language as the icon set so
 * they sit beside Lucide icons without looking foreign.
 */
export function GithubMark({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 1.8a10.2 10.2 0 0 0-3.23 19.88c.5.09.69-.22.69-.49v-1.9c-2.83.61-3.43-1.19-3.43-1.19-.46-1.18-1.13-1.5-1.13-1.5-.92-.63.07-.62.07-.62 1.02.07 1.56 1.05 1.56 1.05.9 1.55 2.37 1.1 2.95.84.09-.66.35-1.1.64-1.36-2.26-.26-4.63-1.13-4.63-5.03 0-1.11.4-2.02 1.05-2.73-.11-.26-.46-1.3.1-2.71 0 0 .85-.27 2.79 1.05a9.7 9.7 0 0 1 5.08 0c1.94-1.32 2.79-1.05 2.79-1.05.56 1.41.21 2.45.1 2.71.65.71 1.05 1.62 1.05 2.73 0 3.91-2.38 4.77-4.65 5.02.36.32.68.94.68 1.89v2.8c0 .27.19.59.7.49A10.2 10.2 0 0 0 12 1.8Z" />
    </svg>
  );
}

export function LinkedinMark({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4v11H3v-11Zm6.5 0h3.8v1.5h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76v5.69h-4v-5.05c0-1.2-.02-2.75-1.7-2.75-1.7 0-1.96 1.3-1.96 2.66v5.14h-4v-11Z" />
    </svg>
  );
}

export function WhatsAppMark({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.2a9.7 9.7 0 0 0-8.3 14.7L2.2 22l5.2-1.4A9.7 9.7 0 1 0 12 2.2Zm0 1.8a7.9 7.9 0 0 1 6.7 12.1l-.3.5.8 2.8-2.9-.8-.5.3A7.9 7.9 0 1 1 12 4Zm-3.1 3.6c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.3s1 2.6 1.1 2.8c.1.2 1.9 3 4.6 4.1 2.2.9 2.7.7 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3l-1.9-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.4 6.4 0 0 1-1.9-1.2 7.1 7.1 0 0 1-1.3-1.6c-.1-.2 0-.3.1-.4l.4-.5c.1-.2.2-.3.3-.5v-.5l-.9-2.1c-.2-.5-.4-.4-.6-.4h-.6Z" />
    </svg>
  );
}
