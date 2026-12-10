import { defineField, defineType } from "sanity";

// Ganti "export default defineType" menjadi "export const essayLinks = defineType"
export const essayLinks = defineType({
  name: "essayLinks", 
  title: "Link Pendaftaran & CP Essay",
  type: "document",
  fields: [
    defineField({
      name: "essayRegistrationLink",
      title: "Link Pendaftaran Essay",
      type: "url",
      description: "Satu link untuk navbar, hero, dan CTA. Isi URL Google Form lalu Publish. Kosongkan untuk menonaktifkan pendaftaran.",
      validation: Rule => Rule.uri({ scheme: ["https", "http"] }),
    }),
  ],
});