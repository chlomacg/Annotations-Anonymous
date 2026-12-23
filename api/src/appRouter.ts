import { initTRPC, TRPCError } from '@trpc/server';
import z from 'zod';
import { db } from './db';
import superjson from 'superjson';
import { type ChangeFieldIn, json, type Simplify } from './util';
import { type PortableTextBlock } from '@portabletext/editor';
import { auth } from './auth';
import { CreateExpressContextOptions } from '@trpc/server/adapters/express';
import { fromNodeHeaders } from 'better-auth/node';

// created for each request
export async function createContext({ req, res }: CreateExpressContextOptions) {
  const headers = fromNodeHeaders(req.headers);
  const session = await auth.api.getSession({ headers });

  return {
    req,
    res,
    user: session?.user,
    session: session?.session,
  };
}
type Context = Awaited<ReturnType<typeof createContext>>;
const t = initTRPC.context<Context>().create({
  transformer: superjson,
});

// procedure that can be done without authentication
export const publicProcedure = t.procedure;

// procedure that asserts that the user is logged in
export const authedProcedure = t.procedure.use(async function isAuthed(opts) {
  const { ctx } = opts;
  // `ctx.user` is nullable
  if (!ctx.user) {
    throw new TRPCError({ code: 'UNAUTHORIZED' });
  }

  return opts.next({
    ctx: {
      user: ctx.user,
    },
  });
});

// TODOO: Make a proper validator
const portableTextValidator = z.array(z.any());

export const appRouter = t.router({
  post: {
    fetchMostRecent: publicProcedure.input(z.number()).query(async (opts) => {
      const posts = await db.selectFrom('post').selectAll().orderBy('created_at', 'desc').limit(opts.input).execute();
      type Post = ChangeFieldIn<(typeof posts)[0], 'content', PortableTextBlock[]>;

      return posts as Array<Simplify<Post>>;
    }),
    interactions: {
      getStats: publicProcedure.input(z.uuidv7()).query(async (opts) => {
        const postId = opts.input;

        const { likes } = await db
          .selectFrom('like')
          .where('post_id', '=', postId)
          .select(db.fn.countAll<number>().as('likes'))
          .executeTakeFirstOrThrow();
        const { reposts } = await db
          .selectFrom('repost')
          .where('post_id', '=', postId)
          .select(db.fn.countAll<number>().as('reposts'))
          .executeTakeFirstOrThrow();
        const replies = (
          await db.selectFrom('post').where('post.id', '=', postId).select('post.replies').executeTakeFirstOrThrow()
        ).replies?.length;

        return { postId: opts.input, likes, reposts, replies };
      }),
      byUser: authedProcedure.input(z.uuidv7()).query(async (opts) => {
        const { id: userId } = opts.ctx.user;
        const postId = opts.input;

        const liked =
          (await db
            .selectFrom('like')
            .select('liker_id')
            .where('liker_id', '=', userId)
            .where('post_id', '=', postId)
            .executeTakeFirst()) != undefined;
        const reposted =
          (await db
            .selectFrom('repost')
            .select('reposter_id')
            .where('reposter_id', '=', userId)
            .where('post_id', '=', postId)
            .executeTakeFirst()) != undefined;

        return { postId: opts.input, liked, reposted };
      }),
    },
    send: authedProcedure.input(portableTextValidator).mutation(async (opts) => {
      const content = json(opts.input);
      const { id: author_id, handle: author_handle, displayName: author_display_name } = opts.ctx.user;

      const storedPost = await db
        .insertInto('post')
        .values({
          content,
          author_id,
          author_display_name,
          author_handle,
        })
        .returning('id')
        .executeTakeFirst();

      return storedPost?.id;
    }),
    setLikeOnPost: authedProcedure
      .input(
        z.object({
          postId: z.uuidv7(),
          likeState: z.boolean(),
        }),
      )
      .mutation(async (opts) => {
        const { postId: post_id, likeState: liked } = opts.input;
        const liker_id = opts.ctx.user.id;

        // TODOO: error if unliking and there exists no like, or liking twice ?
        if (liked) {
          await db
            .insertInto('like')
            .values({
              liker_id,
              post_id,
            })
            .execute();
        } else {
          await db.deleteFrom('like').where('liker_id', '=', liker_id).where('post_id', '=', post_id).execute();
        }
      }),
    setRepost: authedProcedure
      .input(
        z.object({
          postId: z.uuidv7(),
          repostState: z.boolean(),
        }),
      )
      .mutation(async (opts) => {
        const { postId: post_id, repostState: reposted } = opts.input;
        const reposter_id = opts.ctx.user.id;

        // TODOO: error if unliking and there exists no like, or liking twice ?
        if (reposted) {
          await db
            .insertInto('repost')
            .values({
              reposter_id,
              post_id,
            })
            .execute();
        } else {
          await db.deleteFrom('repost').where('reposter_id', '=', reposter_id).where('post_id', '=', post_id).execute();
        }
      }),
    // postReply:
  },

  book: {
    setReadingProgress: authedProcedure
      .input(z.object({ chapterId: z.string(), paragraphIndexLastRead: z.int() }))
      .mutation(async ({ input, ctx }) => {
        const user_id = ctx.user.id;
        const { chapterId: chapter_id, paragraphIndexLastRead: paragraph_index_last_read } = input;

        await db
          .insertInto('readingProgress')
          .values({
            user_id,
            chapter_id,
            paragraph_index_last_read,
          })
          .onConflict((oc) =>
            oc.column('user_id').doUpdateSet((eb) => ({
              chapter_id: eb.ref('excluded.chapter_id'),
              paragraph_index_last_read: eb.ref('excluded.paragraph_index_last_read'),
              last_read_on: new Date(),
            })),
          )
          .execute();
      }),
    getReadingProgress: authedProcedure.input(z.string()).query(async ({ input, ctx }) => {
      const userId = ctx.user.id;

      return await db
        .selectFrom('readingProgress')
        .selectAll()
        .where('user_id', '=', userId)
        .where('chapter_id', '=', input)
        .execute();
    }),
    getMostRecentlyReadChapter: authedProcedure.query(async ({ ctx }) => {
      const userId = ctx.user.id;

      return await db
        .selectFrom('readingProgress')
        .select(['chapter_id', 'paragraph_index_last_read', 'last_read_on'])
        .where('user_id', '=', userId)
        .orderBy('last_read_on', 'desc')
        .executeTakeFirst();
    }),
  },
});
export type AppRouter = typeof appRouter;
