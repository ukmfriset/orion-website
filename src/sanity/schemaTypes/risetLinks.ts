import { defineField, defineType } from "sanity";

export const risetLinks = defineType({
  name: "risetLinks",
  title: "Link Pendaftaran & CP Riset",
  type: "document",
  fields: [
    defineField({
      name: "rpkRegistrationLink",
      title: "Link Pendaftaran RPK",
      type: "url",
      description: "Satu link untuk navbar, hero, dan CTA. Isi URL Google Form lalu Publish. Kosongkan untuk menonaktifkan pendaftaran.",
      validation: Rule => Rule.uri({ scheme: ["https", "http"] }),
    }),
  ],
});