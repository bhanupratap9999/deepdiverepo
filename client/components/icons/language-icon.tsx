import * as React from "react";

export type SupportedLanguage =
  | "typescript"
  | "javascript"
  | "python"
  | "java"
  | "go"
  | "rust"
  | "cpp"
  | "c"
  | "csharp"
  | "php"
  | "ruby"
  | "html"
  | "css"
  | "json"
  | "yaml"
  | "markdown"
  | "sql"
  | "shell"
  | "dockerfile"
  | string;

interface LanguageIconProps extends React.SVGProps<SVGSVGElement> {
  language?: SupportedLanguage | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<"sm" | "md" | "lg", string> = {
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
};

export function getLanguageLabel(language?: string | null): string {
  if (!language) return "Unknown";
  return language;
}

export function LanguageIcon({ language = "code", size = "md", className, ...props }: LanguageIconProps) {
  const resolvedClassName = className ?? SIZE_CLASSES[size];
  const normalized = (language || "").toLowerCase().trim();

  switch (normalized) {
    case "ts":
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path d="M11.5 8.5H5.5V11H7.3V18H9.7V11H11.5V8.5Z" fill="white" />
          <path
            d="M18.8 11.2C18.2 10.6 17.4 10.2 16.3 10.2C15.3 10.2 14.5 10.5 14 11C13.5 11.5 13.2 12.1 13.2 12.8C13.2 13.5 13.5 14.1 14 14.6C14.6 15.1 15.6 15.5 16.8 15.9C17.7 16.2 18.2 16.5 18.5 16.8C18.8 17.1 18.9 17.5 18.9 18C18.9 18.6 18.6 19.1 18.1 19.5C17.6 19.9 16.9 20.1 16 20.1C14.9 20.1 13.9 19.7 13.1 19L14.2 17.2C14.7 17.7 15.4 18 16 18C16.5 18 16.9 17.9 17.1 17.7C17.3 17.5 17.4 17.2 17.4 16.9C17.4 16.5 17.2 16.2 16.8 16C16.4 15.8 15.6 15.4 14.6 15C13.6 14.6 12.9 14.1 12.4 13.5C12 12.9 11.8 12.2 11.8 11.3C11.8 10.3 12.2 9.5 13 8.9C13.8 8.3 14.9 8 16.2 8C17.2 8 18.1 8.3 18.8 8.8L17.8 10.7C17.3 10.3 16.7 10.1 16.1 10.1C15.6 10.1 15.2 10.2 15 10.4C14.8 10.6 14.7 10.8 14.7 11.1C14.7 11.4 14.9 11.6 15.2 11.8C15.6 12 16.3 12.3 17.3 12.7C18.4 13.1 19.2 13.7 19.7 14.3C20.2 14.9 20.5 15.8 20.5 16.8C20.5 17.9 20.1 18.8 19.2 19.5C18.4 20.1 17.2 20.5 15.7 20.5C14.4 20.5 13.2 20 12.2 19.2L13.5 17.3C14.2 17.9 15 18.2 15.8 18.2C16.4 18.2 16.8 18 17.1 17.8C17.4 17.6 17.5 17.3 17.5 17C17.5 16.6 17.3 16.3 17 16.1C16.7 15.9 16 15.5 14.9 15.1L18.8 11.2Z"
            fill="white"
          />
        </svg>
      );

    case "js":
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path
            d="M7.5 18.5C6.7 18.5 6 18.2 5.5 17.7L6.5 16.2C6.8 16.5 7.2 16.7 7.7 16.7C8.2 16.7 8.5 16.4 8.5 15.8V10H10.5V15.9C10.5 17.6 9.4 18.5 7.5 18.5ZM13.8 18.5C12.4 18.5 11.4 17.8 10.8 16.7L12.4 15.6C12.8 16.3 13.3 16.7 13.9 16.7C14.6 16.7 15 16.3 15 15.8C15 15.3 14.6 15 13.7 14.6L13.1 14.3C11.6 13.7 10.9 12.9 10.9 11.6C10.9 10.2 12.1 9.2 13.7 9.2C14.8 9.2 15.7 9.7 16.3 10.6L14.8 11.7C14.4 11.1 14.1 10.9 13.6 10.9C13.1 10.9 12.8 11.2 12.8 11.6C12.8 12.1 13.1 12.3 13.9 12.6L14.5 12.9C16.2 13.6 17 14.4 17 15.8C17 17.4 15.6 18.5 13.8 18.5Z"
            fill="#000000"
          />
        </svg>
      );

    case "py":
    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
          <path
            d="M11.9 2c-4 0-3.8 1.7-3.8 1.7l.01 1.8h3.9v.6H6.4S4 5.8 4 9.9s2.1 3.9 2.1 3.9h1.3v-1.9s-.1-2.1 2.1-2.1h3.6s2-.1 2-2V4.1s.3-2.1-3.2-2.1zm-1.1 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4 0 3.8-1.7 3.8-1.7l-.01-1.8h-3.9v-.6h5.6s2.4.3 2.4-3.8-2.1-3.9-2.1-3.9h-1.3v1.9s.1 2.1-2.1 2.1h-3.6s-2 .1-2 2v3.6s-.3 2.2 3.2 2.2zm1.1-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z"
            fill="#FFD43B"
          />
        </svg>
      );

    case "java":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
          <path
            d="M8.8 18.5c1.4.1 2.9-.2 4.2-.7 1.4-.6 2.5-1.5 2.5-1.5s-.8.6-2.1 1.1c-1.3.4-2.8.6-4.6.4-2.1-.2-3.1-.9-3.1-.9s.9.8 3.1 1.1zm-.5-2.6c1.3.1 2.7-.2 3.9-.6 1.3-.5 2.3-1.4 2.3-1.4s-.8.5-2 1c-1.2.4-2.6.5-4.2.3-2-.2-2.9-.8-2.9-.8s.8.7 2.9.9zm4.8-5.3c.7 1.1-.3 2.1-.3 2.1s1.3-.7 1.7-1.8.1-2.3-1.4-3.4c-1.5-1.1-1.3-2.1-1.3-2.1s-.4.8.4 1.8c.8 1 1.6 1.7.9 3.4zm-1.8-6.1s.8.8 0 2.2c-.8 1.4-.4 2.2-.4 2.2s.5-.7.4-1.5c-.1-.8-.6-1.5 0-2.9z"
            fill="#EA2D2E"
          />
        </svg>
      );

    default:
      // Standard generic code / file icon
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          {...props}
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
  }
}

export default LanguageIcon;
