import { defineStackbitConfig } from "@stackbit/types";
import { GitContentSource } from "@stackbit/cms-git";

export default defineStackbitConfig({
  stackbitVersion: "~0.6.0",
  contentSources: [
    new GitContentSource({
      rootPath: __dirname,
      contentDirs: ["content"],
      models: [
        {
          name: "Page",
          type: "page",
          urlPath: "/{slug}",
          filePath: "content/pages/{slug}.json",
          fields: [
            { name: "title", type: "string", required: true },
            { name: "slug", type: "string", required: true },
            { name: "sections", type: "list", items: { type: "reference", models: ["Section"] } }
          ]
        },
        {
          name: "Section",
          type: "object",
          fields: [
            { name: "id", type: "string", required: true },
            { name: "type", type: "enum", options: ["hero", "text", "features", "cta", "stats"], required: true },
            { name: "title", type: "string" },
            { name: "content", type: "markdown" },
            { name: "order", type: "number" },
            { name: "isVisible", type: "boolean", default: true },
            {
              name: "metadata",
              type: "object",
              fields: [
                { name: "backgroundImage", type: "image" },
                { name: "overlayColor", type: "string" },
                { name: "textAlignment", type: "enum", options: ["left", "center", "right"] },
                { name: "fontSize", type: "enum", options: ["sm", "base", "lg", "xl"] },
                { name: "columns", type: "number" },
                { name: "showIcons", type: "boolean" },
                { name: "buttonText", type: "string" },
                { name: "buttonUrl", type: "string" },
                { name: "buttonStyle", type: "enum", options: ["primary", "secondary", "outline"] }
              ]
            }
          ]
        },
        {
          name: "Navigation",
          type: "data",
          filePath: "content/data/navigation.json",
          fields: [
            {
              name: "items",
              type: "list",
              items: {
                type: "object",
                fields: [
                  { name: "label", type: "string", required: true },
                  { name: "url", type: "string", required: true },
                  { name: "isExternal", type: "boolean", default: false }
                ]
              }
            }
          ]
        }
      ],
      assetsConfig: {
        referenceType: "static",
        staticDir: "public",
        uploadDir: "images",
        publicPath: "/"
      }
    })
  ]
});
