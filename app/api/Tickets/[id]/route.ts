import Tickets from "@/app/(models)/Tickets";
import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    await connectDB();
    const { id } = await params;
    const ticket = await Tickets.findOne({ _id: id });
    return NextResponse.json(ticket, { status: 200 });
  } catch (error) {
    console.error("GET /api/Tickets/[id] failed:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { message: "Failed to fetch ticket", error: message },
      { status: 500 },
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    await connectDB();
    const { id } = await params;
    const body = await request.json();
    const ticket = await Tickets.findByIdAndUpdate(id, body);
    return NextResponse.json(ticket, { status: 200 });
  } catch (error) {
    console.error("PUT /api/Tickets/[id] failed:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { message: "Failed to update ticket", error: message },
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } },
) {
  try {
    await connectDB();
    const { id } = await params;
    await Tickets.findByIdAndDelete(id);
    return NextResponse.json({ message: "Ticket deleted" }, { status: 200 });
  } catch (error) {
    console.error("DELETE /api/Tickets/[id] failed:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { message: "Failed to delete ticket", error: message },
      { status: 500 },
    );
  }
}
