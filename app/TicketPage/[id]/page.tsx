import TicketForm from "@/app/(components)/TicketForm";

interface TicketPageProps {
  params: { id: string };
}

async function TicketPage({ params }: TicketPageProps) {
  const { id } = await params;
  return <TicketForm />;
}

export default TicketPage;
