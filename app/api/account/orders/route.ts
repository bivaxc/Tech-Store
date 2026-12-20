import { getServerSession } from "next-auth/next";
import { NextResponse } from "next/server";
import { authOptions } from "@/utils/authOptions";
import prisma from "@/utils/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getServerSession(authOptions);
  const email = session?.user?.email;

  if (!email) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }

  try {
    const orders = await prisma.customer_order.findMany({
      where: { email },
      orderBy: { dateTime: "desc" },
      take: 30,
      include: {
        products: {
          include: {
            product: {
              select: { id: true, title: true, slug: true, mainImage: true, price: true },
            },
          },
        },
      },
    });

    return NextResponse.json(
      orders.map(({ products, ...order }) => ({
        ...order,
        products: products.map(({ product, quantity }) => ({
          ...product,
          quantity,
        })),
      })),
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (error) {
    console.error("Account order lookup failed:", error);
    return NextResponse.json({ error: "Unable to load order history" }, { status: 500 });
  }
}
