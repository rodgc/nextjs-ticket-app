interface TicketPageProps {
  params: { id: string };
}

async function TicketPage({ params }: TicketPageProps) {
  const { id } = await params;
  return <div>TicketPage {id}</div>;
}

export default TicketPage;
