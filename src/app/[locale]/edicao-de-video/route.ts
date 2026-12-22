import { landing } from "./landing";
export async function GET(
  _request: Request,
  context: { params: Promise<{ locale: string }> },
) {
  return landing((await context.params).locale, false);
}
