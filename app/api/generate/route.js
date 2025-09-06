import clientPromise from '@/lib/mongodb'
 
export  async function POST(request) {
  try {
    const body=await request.json();
    let normalizedUrl = body.url;
  if (!/^https?:\/\//i.test(body.url)) {
    normalizedUrl = `https://${body.url}`;
  }
    const client = await clientPromise
    const db = client.db('BitLinks')
 
    const collection = await db.collection('url')
    //Check if the short url exist
    const doc=await collection.findOne({shorturl:body.shorturl});
    if(doc){
        return Response.json({success:false, error:true, message:'URL already exists!'});

    }
    else{
      await collection.insertOne({url:normalizedUrl, shorturl:body.shorturl});
        return Response.json({success:true, error:false, message:"URL added successfully!"})
    }
   
  } catch (error) {
   return  Response.json({ success: false, error: error.message })
  }
}