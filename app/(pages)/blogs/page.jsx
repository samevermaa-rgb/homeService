import { getBlogs } from "../../../service/blog";
import BlogListingPage from "./BlogListingPage";

export default async function Page() {
  const blogs = await getBlogs(); 
  console.log("Fetched blogs:", blogs); // Debug log to check fetched data
  return (
    <>
    
      <BlogListingPage blogs={blogs} />
    </>
  )

}