import { serve } from '@hono/node-server';
import { createServer, getServerPort, reddit } from '@devvit/web/server';
import type { MenuItemRequest, UiResponse } from '@devvit/web/shared';
import { Hono } from 'hono';
import { formatComment, recommend } from '../recommendations';

const app = new Hono();

app.post('/internal/menu/recommend', async (c) => {
  try {
    const { postId } = await c.req.json<MenuItemRequest>();
    if (!postId) {
      return c.json<UiResponse>({ showToast: 'No post was selected.' }, 400);
    }

    const post = await reddit.getPostById(postId);
    const resources = recommend(`${post.title}\n${post.body ?? ''}`);

    await reddit.submitComment({
      postId,
      text: formatComment(resources),
    });

    return c.json<UiResponse>({
      showToast: {
        text: 'Posted NYC resource recommendations.',
        appearance: 'success',
      },
    });
  } catch (error) {
    console.error('Recommendation failed', error);
    return c.json<UiResponse>(
      { showToast: 'Could not post recommendations. Please try again.' },
      500,
    );
  }
});

serve({
  fetch: app.fetch,
  createServer,
  port: getServerPort(),
});
