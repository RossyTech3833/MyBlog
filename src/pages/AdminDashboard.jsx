import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { Navigate,useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

function AdminDashboard() {
  const user = useSelector((state) => state.auth.user);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate()

  if (user?.email !== "omadachinonso2@gmail.com") {
    return <Navigate to="/Adminlogin" />;
  }

  const handleUpload = () => {
    const widget = window.cloudinary.createUploadWidget(
      {
        cloudName: "dlx4myhg7",
        uploadPreset: "my_blog",
      },
      (error, result) => {
        if (!error && result && result.event === "success") {
          console.log("Image uploaded:", result.info.secure_url);
          setImage(result.info.secure_url);
          setPreviewUrl(result.info.secure_url);
        }
      }
    );
    // open the upload interface for your file
    widget.open();
  };

  const handlePost = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, "posts"), {
        title,
        description,
        category,
        author,
        imageUrl: image,
        createdAt: new Date(),
      });

      alert("Post submitted successfully!");
      setTitle("");
      setDescription("");
      setCategory("");
      setAuthor("");
      setImage(null);
      setPreviewUrl(null);

      navigate("/");
    } catch (error) {
      console.error("Error adding post:", error);
      alert("Something went wrong, check the console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-xl font-bold mb-4">Create New Post</h1>

      <form onSubmit={handlePost} className="space-y-4">
        <input
          type="text"
          value={title}
          placeholder="Title"
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-300 rounded px-4 py-2"
          required
        />

        <textarea
          value={description}
          placeholder="Content"
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border border-gray-300 rounded px-4 py-2"
          required
        />

        <div>
          <label className="block font-semibold">Category:</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-gray-300 rounded px-4 py-2"
            required
          >
            <option value="">Select category</option>
            <option value="Entertainment">Entertainment</option>
            <option value="News">News</option>
            <option value="Extra">Extra</option>
            <option value="Daily Travel and Scholarship Tips">
              Daily Travel and Scholarship Tips
            </option>
            <option value="Religion">Religion</option>
          </select>
        </div>

        <input
          type="text"
          value={author}
          placeholder="Author"
          onChange={(e) => setAuthor(e.target.value)}
          className="w-full border border-gray-300 rounded px-4 py-2"
          required
        />

        <button
          type="button"
          onClick={handleUpload}
          className="bg-gray-600 text-white px-4 py-2 rounded cursor-pointer"
        >
          Upload Image
        </button>

        {previewUrl && (
          <img
            src={previewUrl}
            alt="Preview"
            className="w-32 h-32 object-cover mt-4 rounded"
          />
        )}

        <button
          type="submit"
          className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded"
          disabled={loading}
        >
          {loading ? "Posting..." : "Post" } 
        </button>
      </form>
    </div>
  );
}

export default AdminDashboard;
