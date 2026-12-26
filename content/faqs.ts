export type Faq = { q: string; a: string };

export const distributionFaqs: Faq[] = [
  { q: "How early should I send my release?", a: "As early as you can. Platforms need time to process a release, and extra time lets us fix problems and plan promotion before the date. Tell us your date first and we will say whether it is realistic." },
  { q: "My song is already out through someone else. Can I move it?", a: "Usually, yes. Send us the existing links and the ISRC codes. Keeping the same codes and details helps platforms recognise it as the same recording. Do not take the old version down until we have agreed the order of steps." },
  { q: "Can I release a cover song?", a: "Often you can, but a cover needs the right licence for the song itself. Tell us it is a cover and who wrote the original, and we will go through what is needed before anything is delivered." },
  { q: "Which platforms will my music go to?", a: "We confirm the platforms with you for each release, because the right choice depends on the music and the territories. Ask us for the current list when you get in touch." },
];

export const artistFaqs: Faq[] = [
  { q: "I have only one song. Is that enough?", a: "Yes. Many artists start with a single. Send it with your artwork and credits, and we will take it from there." },
  { q: "Do I need a YouTube channel first?", a: "No. If you have one, we can help manage it. If you do not, we can talk about whether starting one makes sense for your music." },
  { q: "Can I use just one service?", a: "Yes. You can come to us for distribution alone, for YouTube alone, or for several services together." },
  { q: "What if my recording uses a beat or sample?", a: "Tell us at the start. We need to know you have permission to release it, and some beats and samples cannot be used with Content ID because other people license them too." },
];

export const labelFaqs: Faq[] = [
  { q: "Do we have to move the whole catalogue at once?", a: "No. We can begin with new releases and move older titles in batches, in an order that suits you." },
  { q: "What do you need to get started?", a: "A list of your releases with track names, artists and codes such as ISRC and UPC if you have them. Whatever is missing, we can work through together." },
  { q: "What happens when two parties claim the same track?", a: "We compare the ownership information, tell you what is in conflict and follow it up. Clear contracts and split records make this much quicker." },
  { q: "Can you work with our existing team?", a: "Yes. Some labels hand over daily operations, while others need help with one area such as YouTube CMS or royalty reporting." },
];
