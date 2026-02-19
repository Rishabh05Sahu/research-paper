import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Paper from "@/models/Paper";

export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();

  const paper = await Paper.create(body);

  return NextResponse.json(paper, { status: 201 });
}

export async function GET() {
  await connectDB();
  const papers = await Paper.find().sort({ createdAt: -1 });

  return NextResponse.json(papers);
}
