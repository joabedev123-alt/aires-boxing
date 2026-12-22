import { handleForm } from "@/lib/mail";

export const POST = (request: Request) => handleForm(request, "partnerships");
