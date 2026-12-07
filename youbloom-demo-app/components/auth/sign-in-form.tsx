"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  LogOut,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useAuth } from "@/context/auth-context";

const VALID_DEMO_PHONE = "+254712345678";

function validatePhoneInput(value: string): string | null {
  const trimmed = value.trim();

  if (!trimmed) {
    return "Phone number is required.";
  }

  if (!trimmed.startsWith("+")) {
    return "Phone number must start with a country code (e.g., +254).";
  }

  if (!trimmed.startsWith("+254")) {
    return "Please use the +254 country code (e.g., +254712345678).";
  }

  if (!/^\+254\d{9}$/.test(trimmed)) {
    return "Enter a valid phone number with 9 digits after +254.";
  }

  if (trimmed !== VALID_DEMO_PHONE) {
    return `Invalid credentials. Use ${VALID_DEMO_PHONE} to sign in.`;
  }

  return null;
}

const SignInForm = () => {
  const router = useRouter();
  const {
    phone: activePhone,
    isAuthenticated,
    isHydrated,
    login,
    logout,
  } = useAuth();

  const [phoneInput, setPhoneInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationError = validatePhoneInput(phoneInput);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setIsSubmitting(true);
    login(phoneInput.trim());
    router.push("/");
    setIsSubmitting(false);
  };

  if (isHydrated && isAuthenticated) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader className="justify-items-center text-center">
          <CheckCircle2 className="mb-1 size-8 text-primary" />
          <CardTitle className="text-xl font-bold">
            You&apos;re signed in
          </CardTitle>
          <CardDescription>
            Signed in with
            <span className="font-medium text-foreground"> {activePhone}</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <Button asChild size="lg" className="w-full">
            <Link href="/">
              Go to Main Page
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="w-full"
            onClick={logout}
          >
            <LogOut className="size-4" />
            Sign Out
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="justify-items-center space-y-1 text-center">
        <CardTitle className="text-2xl font-bold tracking-tight">
          Sign In
        </CardTitle>
        <CardDescription>
          Enter your phone number to access your account
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="phone" className="block text-xs font-medium">
              Phone Number
            </label>
            <InputGroup className="h-10">
              <InputGroupAddon>
                <Phone className="size-4" />
              </InputGroupAddon>
              <InputGroupInput
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder={VALID_DEMO_PHONE}
                value={phoneInput}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "phone-error" : undefined}
                onChange={(e) => {
                  setPhoneInput(e.target.value);
                  if (error) setError(null);
                }}
                className="h-full text-sm md:text-sm"
              />
            </InputGroup>

            {error && (
              <p
                id="phone-error"
                role="alert"
                className="flex items-center gap-1.5 text-xs text-destructive"
              >
                <AlertCircle className="size-3.5 shrink-0" />
                <span>{error}</span>
              </p>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 rounded-md border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
            <span>
              Demo number:{" "}
              <code className="font-mono font-medium text-foreground">
                {VALID_DEMO_PHONE}
              </code>
            </span>
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={() => {
                setPhoneInput(VALID_DEMO_PHONE);
                setError(null);
              }}
            >
              Use demo
            </Button>
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={isSubmitting}
          >
            <span>{isSubmitting ? "Signing in..." : "Sign In"}</span>
            <ArrowRight className="size-4" />
          </Button>
        </form>
      </CardContent>

      <CardFooter className="justify-center border-t">
        <Button asChild variant="link" size="sm">
          <Link href="/">
            <ArrowLeft className="size-3.5" />
            Back to Main Page
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default SignInForm;
