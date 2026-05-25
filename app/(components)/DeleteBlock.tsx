"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";

function DeleteBlock({ id }: { id: string }) {
  const router = useRouter();
  const deleteTicket = async () => {
    const res = await fetch(`/api/Tickets/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      throw new Error("Failed to delete ticket");
    }

    router.refresh();
    return res;
  };

  return (
    <FontAwesomeIcon
      icon={faX}
      className="text-red-400 hover:cursor-pointer hover:text-red-200"
      onClick={deleteTicket}
    />
  );
}

export default DeleteBlock;
