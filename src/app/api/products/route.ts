import { NextResponse } from "next/server";
import { isDatabaseConfigured, prisma } from "@/lib/db";
import { initialCategories, initialProducts } from "@/data/mockData";

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({
      source: "fallback",
      categories: initialCategories,
      products: initialProducts,
    });
  }

  try {
    const [categories, dbProducts] = await Promise.all([
      prisma.category.findMany({ orderBy: { displayOrder: "asc" } }),
      prisma.product.findMany({
        include: {
          category: true,
          images: { orderBy: { sortOrder: "asc" } },
          variants: {
            orderBy: { sortOrder: "asc" },
            include: { inventory: true },
          },
          reviews: { orderBy: { createdAt: "desc" } },
        },
      }),
    ]);

    const products = dbProducts.map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      sku: p.sku,
      category: p.category.name,
      categorySlug: p.category.slug,
      subcategory: p.subcategory,
      subProduct: p.subProduct || undefined,
      brand: p.brand,
      shortDescription: p.shortDescription,
      description: p.description,
      images: p.images.map((img) => img.url),
      variants: p.variants.map((v) => ({
        id: v.id,
        weight: v.weight,
        sku: v.sku,
        price: v.price,
        mrp: v.mrp,
        discountPercent: v.discountPercent,
        stock: v.inventory?.quantity ?? 0,
      })),
      defaultVariantIndex: p.defaultVariantIndex,
      ingredients: JSON.parse(p.ingredientsJson || "[]"),
      allergens: p.allergens || undefined,
      nutrition: JSON.parse(p.nutritionJson || "{}"),
      origin: p.origin,
      shelfLife: p.shelfLife,
      storageInstructions: p.storageInstructions,
      costing: {
        purchaseCost: p.purchaseCost,
        packagingCost: p.packagingCost,
        inboundFreight: p.inboundFreight,
        packingLabour: p.packingLabour,
        outboundShippingEstimated: p.outboundShippingEstimated,
      },
      rating: p.rating,
      reviewCount: p.reviewCount,
      reviews: p.reviews.map((r) => ({
        id: r.id,
        customerName: r.customerName,
        rating: r.rating,
        comment: r.comment,
        date: r.createdAt.toISOString(),
        verifiedPurchase: r.isVerifiedPurchase,
      })),
      isFeatured: p.isFeatured,
      isBestSeller: p.isBestSeller,
      status: p.status,
      dietaryTags: JSON.parse(p.dietaryTagsJson || "[]"),
    }));

    return NextResponse.json({
      source: "mysql",
      categories: categories.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        description: c.description,
        image: c.imageUrl,
        featured: c.isFeatured,
      })),
      products,
    });
  } catch (error: unknown) {
    console.error("Failed to fetch MySQL products:", error);
    return NextResponse.json(
      { error: "Failed to fetch product catalog" },
      { status: 500 }
    );
  }
}
