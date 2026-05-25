import Link from "next/link";
import DeleteBlock from "./DeleteBlock";
import PriorityDisplay from "./PriorityDisplay";
import ProgressDisplay from "./ProgressDisplay";
import StatusDisplay from "./StatusDisplay";
import { Ticket } from "../page";

interface TicketCardProps {
  id: string;
  ticket: Ticket;
}

const formatTimestamp = (timestamp: string) => {
  const options = {
    year: "numeric" as const,
    month: "2-digit" as const,
    day: "2-digit" as const,
    hour: "2-digit" as const,
    minute: "2-digit" as const,
    hour12: true,
  };

  const date = new Date(timestamp);
  const formattedDate = date.toLocaleDateString("en-US", options);

  return formattedDate;
};

async function TicketCard({ id, ticket }: TicketCardProps) {
  return (
    <div className="flex flex-col bg-card hover:bg-card-hover hover:cursor-pointer hover:scale-[1.02] transition-transform rounded-md shadow-lg p-3 m-2">
      <div className="flex mb-3 ">
        <PriorityDisplay priority={ticket.priority} />
        <div className="ml-auto">
          <DeleteBlock id={ticket._id} />
        </div>
      </div>
      <Link
        href={`/TicketPage/${ticket._id}`}
        style={{ display: "contents" }}
      >
        <h4>{ticket.title}</h4>
        <hr className="h-px border-o bg-page mb-2" />
        <p className="whitespace-pre-wrap">{ticket.description}</p>
        <div className="flex-gow"></div>
        <div className="flex mt-2 ">
          <div className="flex flex-col">
            <p className="text-xs my-1">{formatTimestamp(ticket.createdAt)}</p>
            <ProgressDisplay progress={ticket.progress} />
          </div>
          <div className="ml-auto flex items-end">
            <StatusDisplay status={ticket.status} />
          </div>
        </div>
      </Link>
    </div>
  );
}

export default TicketCard;
