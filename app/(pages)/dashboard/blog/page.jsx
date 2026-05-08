import BlogPage from "./BlogPage";
import {getBlogs,getBlogById} from "@/service/blog"; 
import { updateBlog } from "@/service/blog";
export default async function Page() {
  const blogs = await getBlogs();

  console.log("Fetched blogs:", blogs.data.posts);
  return (
    <>
      <BlogPage blogs={blogs.data.posts}/>
    </>
  );
}