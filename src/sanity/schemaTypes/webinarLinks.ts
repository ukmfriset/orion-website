import { defineField, defineType } from "sanity";

export const webinarLinks = defineType({
  name: "webinarLinks",
  title: "Link Pendaftaran & CP Webinar",
  type: "document",
  fields: [
    defineField({
      name: "webinarRegistrationLink",
      title: "Link Pendaftaran Webinar",
      type: "url",
      description: "Satu link untuk navbar, hero, dan CTA. Isi URL Google Form lalu Publish. Kosongkan untuk menonaktifkan pendaftaran.",
      validation: Rule => Rule.uri({ scheme: ["https", "http"] }),
    }),
  ],
});