import Invite from "./components/Invite";

export default async function Home({
  searchParams,
}: PageProps<"/">) {
  const params = await searchParams;
  const toRaw = params?.to;
  const to = typeof toRaw === "string" ? toRaw : null;

  return <Invite to={to} />;
}
