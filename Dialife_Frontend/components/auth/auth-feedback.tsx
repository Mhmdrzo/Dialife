import { Alert } from "@/components/ui";

export interface AuthFeedbackProps {
  error: string | null;
  notice: string | null;
}

export function AuthFeedback({ error, notice }: AuthFeedbackProps) {
  return (
    <>
      {error ? (
        <Alert variant="error" className="mt-md">
          {error}
        </Alert>
      ) : null}

      {notice ? (
        <Alert variant="success" className="mt-md">
          {notice}
        </Alert>
      ) : null}
    </>
  );
}
