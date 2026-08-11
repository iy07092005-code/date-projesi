import PlanForm from "../components/PlanForm";

export default async function PlanPage({
  searchParams,
}: PageProps<"/plan">) {
  const params = await searchParams;
  const toRaw = params?.to;
  const to = typeof toRaw === "string" ? toRaw : null;

  return <PlanForm to={to} />;
}
