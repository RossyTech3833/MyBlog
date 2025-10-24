import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setposts } from "../store/PostSlice";
import { db } from "../firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { Link } from "react-router-dom";

function Home() {
  const dispatch = useDispatch();
  const posts = useSelector((state) => state.post.posts);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // Creating a query to get posts ordered by date 
        const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);

        // Mapping Firestore documents into array of objects
        const postList = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        // Save posts to Redux store
        dispatch(setposts(postList));
      } catch (error) {
        console.error("Error fetching posts:", error);
      }
    };

    fetchPosts();
  }, [dispatch]);

  return (
    <div className="p-4 max-w-6xl mx-auto">
  <h1 className="text-2xl font-bold mb-4">Latest Posts</h1>

  {Array.isArray(posts) && posts.length === 0 ? (
    <p>No posts yet.</p>
  ) : (
    <div className="flex flex-wrap justify-center gap-6">
      {posts.map((post) => (
        
        <div
          key={post.id}
          className="flex flex-col border border-gray-300 p-4 rounded-lg shadow-md 
                     w-full sm:w-[48%] lg:w-[31%] transition-transform hover:scale-[1.02]"
        >
           <Link to={`/post/${post.id}`} key={post.id}>
          <h2 className="text-xl font-semibold text-blue-500 mb-2">
            {post.title}
          </h2>
          </Link>

          {post.imageUrl && (
               <Link to={`/post/${post.id}`} key={post.id}>
            <img
              src={post.imageUrl}
              alt={post.title}
              className="w-full h-56 object-cover rounded mb-3"
            />
            </Link>
          )}

          <p className="text-gray-700 mb-2">{post.description.substring(0, 100)}.....</p>

          <p className="text-sm text-gray-500">
            <span className="font-medium">Category:</span> {post.category}
          </p>

          <p className="text-sm text-gray-500">
            <span className="font-medium text-red-900">Author:</span> {post.author}
          </p>
        </div>
       
      ))}
    </div>
  )}
</div>
  );
}

export default Home;
