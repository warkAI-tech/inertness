import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Products
  products: router({
    list: publicProcedure.query(async () => {
      const { getAllProducts } = await import('./db');
      return getAllProducts();
    }),
    featured: publicProcedure.query(async () => {
      const { getFeaturedProducts } = await import('./db');
      return getFeaturedProducts(8);
    }),
    byId: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      const { getProductById, getProductImages } = await import('./db');
      const product = await getProductById(input.id);
      if (!product) return null;
      const images = await getProductImages(input.id);
      return { ...product, images };
    }),
    bySlug: publicProcedure.input(z.object({ slug: z.string() })).query(async ({ input }) => {
      const { getProductBySlug, getProductImages } = await import('./db');
      const product = await getProductBySlug(input.slug);
      if (!product) return null;
      const images = await getProductImages(product.id);
      return { ...product, images };
    }),
  }),

  // Cart
  cart: router({
    get: protectedProcedure.query(async ({ ctx }) => {
      const { getCartItems, getProductById } = await import('./db');
      const items = await getCartItems(ctx.user.id);
      const itemsWithProducts = await Promise.all(
        items.map(async (item) => {
          const product = await getProductById(item.productId);
          return { ...item, product };
        })
      );
      return itemsWithProducts;
    }),
    add: protectedProcedure
      .input(z.object({ productId: z.number(), quantity: z.number().min(1).default(1) }))
      .mutation(async ({ ctx, input }) => {
        const { addToCart } = await import('./db');
        await addToCart(ctx.user.id, input.productId, input.quantity);
        return { success: true };
      }),
    update: protectedProcedure
      .input(z.object({ id: z.number(), quantity: z.number().min(0) }))
      .mutation(async ({ input }) => {
        const { updateCartItem, removeFromCart } = await import('./db');
        if (input.quantity === 0) {
          await removeFromCart(input.id);
        } else {
          await updateCartItem(input.id, input.quantity);
        }
        return { success: true };
      }),
    remove: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const { removeFromCart } = await import('./db');
        await removeFromCart(input.id);
        return { success: true };
      }),
    clear: protectedProcedure.mutation(async ({ ctx }) => {
      const { clearCart } = await import('./db');
      await clearCart(ctx.user.id);
      return { success: true };
    }),
  }),

  // Orders
  orders: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const { getOrdersByUserId } = await import('./db');
      return getOrdersByUserId(ctx.user.id);
    }),
    byNumber: protectedProcedure
      .input(z.object({ orderNumber: z.string() }))
      .query(async ({ input }) => {
        const { getOrderByNumber, getOrderItems } = await import('./db');
        const order = await getOrderByNumber(input.orderNumber);
        if (!order) return null;
        const items = await getOrderItems(order.id);
        return { ...order, items };
      }),
  }),

  // Categories
  categories: router({
    list: publicProcedure.query(async () => {
      const { getAllCategories } = await import('./db');
      return getAllCategories();
    }),
  }),
});

export type AppRouter = typeof appRouter;
