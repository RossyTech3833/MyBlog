import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

function CategoriesPage() {
  const { categoryName } = useParams();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPostsByCategory = async () => {
      const querySnapshot = await getDocs(collection(db, "posts"));
      const filteredPosts = querySnapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((post) => post.category.toLowerCase() === categoryName.toLowerCase());

      setPosts(filteredPosts);
    };

    fetchPostsByCategory();
  }, [categoryName]);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Category: {categoryName}
      </h1>

      {posts.length === 0 ? (
        <p>No posts for this category yet.</p>
      ) : (
        <div className="flex flex-wrap gap-6">
          {posts.map((post) => (
            <div key={post.id} className="border p-4 rounded-lg w-full sm:w-[48%] lg:w-[31%]">
              <h2 className="text-lg font-semibold mb-2">{post.title}</h2>
              {post.imageUrl && (
                <img src={post.imageUrl} className="w-full h-48 object-cover mb-3" />
              )}
              <p className="text-gray-700">{post.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CategoriesPage;
