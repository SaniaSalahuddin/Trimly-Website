import { redirect } from "next/navigation";
import clientPromise from "@/lib/mongodb";

export default async function Page({ params }) {
  console.log("🔎 Params received:", params); // <-- log params

   const shorturl = (await params).shorturl

  console.log("➡ Short URL param:", shorturl);

  const client = await clientPromise;
  const db = client.db("BitLinks");
  const collection = db.collection("url");

  const doc = await collection.findOne({ shorturl: shorturl });
  console.log("📄 Found document:", doc);

  if (doc) {
    console.log("✅ Redirecting to:", doc.url);
    redirect(doc.url);
  } else {
    console.log("❌ No doc found. Redirecting to host:", process.env.NEXT_PUBLIC_HOST);
    redirect(`${process.env.NEXT_PUBLIC_HOST}`);
  }

  return <div>Debug: {shorturl}</div>;
}
