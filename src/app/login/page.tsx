import LoginCard from "./login-card";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  const denied = (await searchParams).denied === "1";
  return <LoginCard denied={denied} />;
}
