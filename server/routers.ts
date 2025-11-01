import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import {
  getProjects,
  getSkills,
  getSocialLinks,
  createProject,
  updateProject,
  deleteProject,
  createSkill,
  updateSkill,
  deleteSkill,
  createSocialLink,
  updateSocialLink,
  deleteSocialLink,
} from "./db";

export const appRouter = router({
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

  portfolio: router({
    projects: publicProcedure.query(() => getProjects()),
    skills: publicProcedure.query(() => getSkills()),
    socialLinks: publicProcedure.query(() => getSocialLinks()),

    createProject: protectedProcedure
      .input((val: unknown) => {
        const obj = val as Record<string, unknown>;
        return {
          title: String(obj.title || ""),
          description: String(obj.description || ""),
          imageUrl: obj.imageUrl ? String(obj.imageUrl) : undefined,
          projectUrl: obj.projectUrl ? String(obj.projectUrl) : undefined,
          technologies: obj.technologies ? String(obj.technologies) : undefined,
          order: typeof obj.order === "number" ? obj.order : 0,
        };
      })
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") throw new Error("Unauthorized");
        return createProject(input);
      }),

    updateProject: protectedProcedure
      .input((val: unknown) => {
        const obj = val as Record<string, unknown>;
        return {
          id: Number(obj.id),
          title: obj.title ? String(obj.title) : undefined,
          description: obj.description ? String(obj.description) : undefined,
          imageUrl: obj.imageUrl ? String(obj.imageUrl) : undefined,
          projectUrl: obj.projectUrl ? String(obj.projectUrl) : undefined,
          technologies: obj.technologies ? String(obj.technologies) : undefined,
          order: typeof obj.order === "number" ? obj.order : undefined,
        };
      })
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") throw new Error("Unauthorized");
        const { id, ...data } = input;
        return updateProject(id, data);
      }),

    deleteProject: protectedProcedure
      .input((val: unknown) => Number((val as Record<string, unknown>).id))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") throw new Error("Unauthorized");
        return deleteProject(input);
      }),

    createSkill: protectedProcedure
      .input((val: unknown) => {
        const obj = val as Record<string, unknown>;
        return {
          name: String(obj.name || ""),
          category: String(obj.category || ""),
          level: typeof obj.level === "number" ? obj.level : 50,
          order: typeof obj.order === "number" ? obj.order : 0,
        };
      })
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") throw new Error("Unauthorized");
        return createSkill(input);
      }),

    updateSkill: protectedProcedure
      .input((val: unknown) => {
        const obj = val as Record<string, unknown>;
        return {
          id: Number(obj.id),
          name: obj.name ? String(obj.name) : undefined,
          category: obj.category ? String(obj.category) : undefined,
          level: typeof obj.level === "number" ? obj.level : undefined,
          order: typeof obj.order === "number" ? obj.order : undefined,
        };
      })
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") throw new Error("Unauthorized");
        const { id, ...data } = input;
        return updateSkill(id, data);
      }),

    deleteSkill: protectedProcedure
      .input((val: unknown) => Number((val as Record<string, unknown>).id))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") throw new Error("Unauthorized");
        return deleteSkill(input);
      }),

    createSocialLink: protectedProcedure
      .input((val: unknown) => {
        const obj = val as Record<string, unknown>;
        return {
          platform: String(obj.platform || ""),
          url: String(obj.url || ""),
          icon: obj.icon ? String(obj.icon) : undefined,
          order: typeof obj.order === "number" ? obj.order : 0,
        };
      })
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") throw new Error("Unauthorized");
        return createSocialLink(input);
      }),

    updateSocialLink: protectedProcedure
      .input((val: unknown) => {
        const obj = val as Record<string, unknown>;
        return {
          id: Number(obj.id),
          platform: obj.platform ? String(obj.platform) : undefined,
          url: obj.url ? String(obj.url) : undefined,
          icon: obj.icon ? String(obj.icon) : undefined,
          order: typeof obj.order === "number" ? obj.order : undefined,
        };
      })
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") throw new Error("Unauthorized");
        const { id, ...data } = input;
        return updateSocialLink(id, data);
      }),

    deleteSocialLink: protectedProcedure
      .input((val: unknown) => Number((val as Record<string, unknown>).id))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") throw new Error("Unauthorized");
        return deleteSocialLink(input);
      }),
  }),
});

export type AppRouter = typeof appRouter;

