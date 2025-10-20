import { NextResponse } from "next/server";
import { getUserData } from "@/lib/user"; 

export async function GET(
  req: Request,
  { params }: { params: { uuid: string } }
) {
  try {
    const { uuid } = params;
    const data = await getUserData(uuid); // aquí sí puedes usar cookies()
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error al obtener datos del usuario:", error);
    return NextResponse.json({ nombre: "Usuario" }, { status: 500 });
  }
}
