import TicketForm from "@/app/(components)/TicketForm";

interface TicketPageProps {
  params: { id: string };
}

const getTicketById = async (id: string) => {
  const res = await fetch(`http://localhost:3000/api/Tickets/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch ticket");
  }

  return res.json();
};

async function TicketPage({ params }: TicketPageProps) {
  const { id } = await params;
  const EDIT_MOTE = id === "new" ? false : true;
  let updateTicketData = {
    _id: "new",
    title: "",
    description: "",
    priority: 1,
    progress: 0,
    status: "Not Started",
    category: "Hardware Problem",
  };
  
  if (EDIT_MOTE) {
    updateTicketData = await getTicketById(id);
  }

  return <TicketForm ticket={updateTicketData} />;
}

export default TicketPage;
