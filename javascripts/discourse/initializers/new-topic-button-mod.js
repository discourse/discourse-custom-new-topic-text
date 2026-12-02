import { withPluginApi } from "discourse/lib/plugin-api";

export default {
  name: "custom-new-topic-text",
  initialize() {
    withPluginApi(newTopicButton);
  },
};

const newTopicButton = (api) => {
  const overrideTexts = settings.newtopic_override_texts;
  if (!overrideTexts.length) {
    return;
  }

  const categoryTexts = {};

  overrideTexts.split("|").map((frag) => {
    const item = frag.split(",");
    categoryTexts[item[0]] = item[1];
  });

  api.registerValueTransformer("create-topic-label", ({ context }) => {
    const text = categoryTexts[categorySlugPath(context.category)];
    return text ? themePrefix(text) : "topic.create";
  });
};

function categorySlugPath(category) {
  const slugs = [];
  for (let c = category; c; c = c.parentCategory) {
    slugs.unshift(c.slug);
  }
  return slugs.join("/");
}
