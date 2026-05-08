import { getBlogs } from "../../../../data/blogs";
import BlogPage from "./BlogPage";

import {getBlogById} from "@/service/blog";
export default async function BlogDetail({ params }) {

    const { blogId } = await params;

    console.log("Blog ID:", blogId);
    const blogData = await getBlogById(blogId);


    console.log("Fetched Blog Data:", blogData);

    if (!blogId) {
        return <div>Blog ID is missing.</div>;
    }

  
    // const blog = await getBlogs(parseInt(blogId));

  
    // console.log("Blog Data:", blog);
    return (
        <BlogPage blog={blogData} />
       
    );
}   