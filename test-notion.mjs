import { Client } from "@notionhq/client";
import { config } from "dotenv";

// Load environment variables from .env.local
config({ path: ".env.local" });

const notion = new Client({ auth: process.env.NOTION_API_KEY });
const databaseId = process.env.NOTION_DATABASE_ID;

// This function takes one raw movie from Notion and returns a clean version
function cleanMovie(rawMovie) {
  const props = rawMovie.properties;

  return {
    name: props["Movie Name"]?.title?.[0]?.plain_text || "Untitled",
    year: props["Year Released"]?.number || null,
    imdbRating: props["IMDB Rating"]?.number || null,
    platform: props["Platform"]?.select?.name || "Unknown",
    myRating: props["My Rating"]?.select?.name || null,
    cast: props["Cast"]?.rich_text?.[0]?.plain_text || "",
  };
}

async function fetchRomcoms() {
  console.log("Connecting to Notion...");

  const response = await notion.databases.query({
    database_id: databaseId,
  });

  // Clean every movie in the response
  const movies = response.results.map(cleanMovie);

  console.log(`✅ Found ${movies.length} movies\n`);
  console.log("Here are the first 5 movies, cleaned up:\n");
  console.log(movies.slice(0, 5));

  console.log("\n--- Quick stats ---");
  console.log(`Years covered: ${Math.min(...movies.map(m => m.year).filter(Boolean))} to ${Math.max(...movies.map(m => m.year).filter(Boolean))}`);
  console.log(`Platforms found: ${[...new Set(movies.map(m => m.platform))].join(", ")}`);
}

fetchRomcoms().catch((error) => {
  console.error("❌ Something went wrong:", error.message);
});