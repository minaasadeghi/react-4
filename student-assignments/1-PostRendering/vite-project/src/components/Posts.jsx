import React, { useState, useEffect } from "react";
import '../Post.css';
const Post = () => {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await response.json();
        setPost(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <p>Post</p>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {post &&
            post.map((item) => (
              <li key={item.id}>{item.title}</li>
            ))}
        </ul>
      )}
    </div>
  );
};

export default Post;