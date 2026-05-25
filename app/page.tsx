import React from "react";
import TicketCard from "./(components)/TicketCard";

export interface Ticket {
  _id: string;
  title: string;
  description: string;
  category: string;
  priority: number;
  progress: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}

const getTickets: () => Promise<{ tickets: Ticket[] }> = async () => {
  try {
    const rest = await fetch("http://localhost:3000/api/Tickets", {
      cache: "no-store",
    });
    const data = await rest.json();
    return data;
  } catch (error) {
    console.log(error);
    return [];
  }
};

const DashboardPage: React.FC = async () => {
  const { tickets } = await getTickets();

  const uniqueCategories: string[] = [
    ...new Set(tickets?.map((ticket: Ticket) => ticket.category)),
  ];
  return (
    <div className="p-5">
      <div>
        {tickets &&
          uniqueCategories?.map((uniqueCategory: string) => (
            <div key={uniqueCategory} className="mb-4">
              <h2>{uniqueCategory}</h2>
              <div className="lg:grid grid-cols-2 xl:grid-cols-4">
                {tickets
                  .filter(
                    (ticket: Ticket) => ticket.category === uniqueCategory,
                  )
                  .map((ticket: Ticket) => (
                    <TicketCard
                      id={ticket._id}
                      key={ticket._id}
                      ticket={ticket}
                    />
                  ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default DashboardPage;
