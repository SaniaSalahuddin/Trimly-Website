import Image from "next/image";
import Link from "next/link";
import './style.css';
export default function Home() {
  return (
     <div className='grid lg:grid-cols-2 min-h-screen w-full bg-purple-200 '>
        <div className='flex  flex-col items-center mx-auto justify-center'>
<h3 className="text-3xl  font-extrabold ">The best URL Shortener in the Market</h3>
<p className="text-xl text-center px-18 py-2  ">We are the most straightforward URL Shortener in the word. Most of the url shortener will track you or ask you to give your details for login. We understand your needs and hence we have created this URL Shortener </p>
     <div className="flex gap-5 py-5">
      <Link href="/shorten" className='text-xl text-white hover:bg-purple-400 duration-150 cursor-pointer bg-purple-600 py-2 px-5 rounded-xl  font-bold text-white'> <p>Try  Now</p></Link>
 <Link
  href="https://github.com/"
  className="text-xl hover:bg-purple-400 duration-150 cursor-pointer bg-purple-600 py-2 px-5 rounded-xl h-[50px] flex items-center justify-center gap-2"
>
  <lord-icon
    src="https://cdn.lordicon.com/jjxzcivr.json"
    trigger="hover"
    colors="primary:#ffffff,secondary:#ffffff"
    style={{ width: "50px", height: "50px", strokeWidth: "10" }}
  ></lord-icon>
  <span className="font-bold text-white">GitHub</span>
</Link> 
        </div>
      {/* <div className="typewriter-multi">
  <p>🚀 Shorten your links in seconds.</p>
  <p>🔗 Share smarter, not longer.</p>
  <p>✨ Clean. Simple. Powerful.</p>
  <p>📊 Track clicks. Grow faster.</p>
  <p>🌍 Your links, your brand.</p>
</div> */}
<p className="animated-txt"><span></span></p>

</div>
       <div className='flex items-center justify-center'>
          <Image className="mix-blend-darken object-fit" src="https://static.vecteezy.com/system/resources/thumbnails/004/154/417/small_2x/teamwork-or-team-building-office-business-meeting-conference-and-brainstorming-annual-report-and-statistics-graphics-discussion-and-planning-in-flat-style-free-vector.jpg"></Image>  
        </div>
    </div>
  );
}
