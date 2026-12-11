import { SignUpForm } from "@/components/sign-up-form";
import { definePage } from "@/lib/define-page";

const page = definePage({
  ns: "AuthForms.signup",
  path: "/auth/sign-up",
  noindex: true,
});
export const generateMetadata = page.generateMetadata;

export default function Page() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-md">
        <SignUpForm />
      </div>
    </div>
  );
}
