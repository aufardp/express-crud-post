const z = require("zod");

const postSchema = z.object({
  title: z.string(),
  authorName: z.string(),
  content: z.string(),
  published: z.boolean(),
});

module.exports = {
  postSchema,
};
