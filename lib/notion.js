import { Client } from "@notionhq/client";

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const databaseId = process.env.NOTION_DATABASE_ID;

function parseRating(ratingValue) {
  // No value at all → not yet watched
  if (!ratingValue) return { myRating: null, isFavourite: false, isYetToWatch: false };

  const value = ratingValue.trim();

  // Explicit "Yet to Watch" text → mark as such
  if (value.toLowerCase().includes("yet to watch")) {
    return { myRating: null, isFavourite: false, isYetToWatch: true };
  }

  // Count stars
  const fullStars = (value.match(/⭐/g) || []).length;
  const hasHalf = value.includes("½");

  // No stars found and not "Yet to Watch" → treat as unrated
  if (fullStars === 0) {
    return { myRating: null, isFavourite: false, isYetToWatch: false };
  }

  // 6 stars = Saqib's Favourite (beyond the rating scale)
  if (fullStars >= 6) {
    return { myRating: null, isFavourite: true, isYetToWatch: false };
  }

  return {
    myRating: fullStars + (hasHalf ? 0.5 : 0),
    isFavourite: false,
    isYetToWatch: false,
  };
}

function cleanMovie(rawMovie) {
  const props = rawMovie.properties;
  const ratingInfo = parseRating(props["My Rating"]?.select?.name);

  return {
    id: rawMovie.id,
    name: props["Movie Name"]?.title?.[0]?.plain_text || "Untitled",
    year: props["Year Released"]?.number || null,
    imdbRating: props["IMDB Rating"]?.number || null,
    platform: props["Platform"]?.select?.name || "Unknown",
    myRating: ratingInfo.myRating,
    isFavourite: ratingInfo.isFavourite,
    isYetToWatch: ratingInfo.isYetToWatch,
    cast: props["Cast"]?.rich_text?.[0]?.plain_text || "",
  };
}

export async function getAllMovies() {
  const response = await notion.databases.query({
    database_id: databaseId,
  });

  return response.results.map(cleanMovie);
}