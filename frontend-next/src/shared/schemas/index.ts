import { z } from "zod";

// --- Custom Zod Types / Helpers ---

// A generic wrapper for standard API responses (optional, adjust based on backend)
export const ApiResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) => z.object({
  success: z.boolean().optional(),
  message: z.string().optional(),
  data: dataSchema.optional(), // The actual data might be direct or inside `data` depending on backend
}).passthrough(); 

// --- Review Schema ---
export const ReviewSchema = z.object({
  _id: z.string(),
  user: z.string().optional().default(""),
  name: z.string(),
  rating: z.number().min(0).max(5),
  comment: z.string(),
  createdAt: z.string().optional().default(""),
});

export type ZodReview = z.infer<typeof ReviewSchema>;

// --- Product Schema ---
export const ProductSchema = z.object({
  _id: z.string(),
  name: z.string(),
  description: z.string().optional().default(""),
  price: z.number().min(0).optional().default(0),
  discountPrice: z.number().min(0).optional().default(0),
  category: z.string().optional().default(""),
  brand: z.string().optional().default(""),
  image: z.string().optional().default(""),
  images: z.array(z.string()).optional().default([]),
  countInStock: z.number().min(0).optional().default(0),
  rating: z.number().min(0).max(5).optional().default(0),
  numReviews: z.number().min(0).optional().default(0),
  reviews: z.array(ReviewSchema).optional().default([]),
  featured: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  highlight: z.boolean().optional(),
  sizes: z.array(z.string()).optional(),
  colors: z.array(z.string()).optional(),
  quantity: z.number().optional(),
  createdAt: z.string().optional(),
});

export type ZodProduct = z.infer<typeof ProductSchema>;

// Lists
export const ProductListSchema = z.array(ProductSchema);

// --- User Schema ---
export const UserSchema = z.object({
  _id: z.string(),
  name: z.string(),
  email: z.string().email(),
  isAdmin: z.boolean().optional(),
  token: z.string().optional(),
});

export type ZodUser = z.infer<typeof UserSchema>;
