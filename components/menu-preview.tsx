

import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronRight, Star } from "lucide-react";

export default async function MenuPreview() {
  const menuItems = await prisma.menuItem.findMany({
    orderBy: { createdAt: "desc" },
    take: 3,
    select: {
      id: true,
      name: true,
      image: true,
      description: true,
      price: true,
    },
  });

  return (
    <section className="container mx-auto py-16 px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Our Signature Dishes</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          A selection of our most popular dishes loved by our customers
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className="group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow bg-card"
          >
            {/* ইমেজের কন্টেইনার */}
            <div className="relative h-64 w-full">
              {item.image ? (
                <Image
                  src={item.image.startsWith('http') ? item.image : `https://ik.imagekit.io/vwwosltps/${item.image}`}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority={false}
                />
              ) : (
                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                   <span className="text-gray-400">No Image Available</span>
                </div>
              )}
            </div>

            {/* টেক্সট কন্টেন্ট */}
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold">{item.name}</h3>
                <span className="font-bold text-primary text-lg">
                  ${Number(item.price).toFixed(2)}
                </span>
              </div>
              <p className="text-muted-foreground mb-4 line-clamp-2">
                {item.description}
              </p>
              <div className="flex items-center">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                <span className="text-sm font-medium">4.5 Rating</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <Button asChild size="lg" className="rounded-full">
          <Link href="/menu">
            View Full Menu <ChevronRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}