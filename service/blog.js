export const getBlogs = async () => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blogs`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch blogs");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return [];
  }
};

export const getBlogById = async (id) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/blogs/${id}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch blog");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching blog:", error);
    return null;
  }
};


export const createBlog = async (blogData) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/blogs`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(blogData),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to create blog");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error creating blog:", error);
    return null;
  }
};

export const updateBlog = async (id, blogData) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/blogs/${id}`,
      {
        method: "PUT", // or "PATCH"
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(blogData),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to update blog");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error updating blog:", error);
    return null;
  }
};

export const deleteBlog = async (id) => {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/blogs/${id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to delete blog");
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Delete blog error:", error);
    throw error;
  }
};