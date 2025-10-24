import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase'

function Home1() {
  const { id } = useParams()
  const [details, setDetails] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getDetails = async () => {
      try {
        const docRef = doc(db, "posts", id)
        const docSnap = await getDoc(docRef)

        if (docSnap.exists()) {
          setDetails({ id: docSnap.id, ...docSnap.data() })
        } else {
          console.log("No such document!");
        }
      } catch (error) {
        console.error("Error fetching post details:", error)
      } finally {
        setLoading(false)
      }
    }

    getDetails()
  }, [id])

  if (loading) return <p className="text-center">Loading...</p>
  if (!details) return <p className="text-center">Post not found</p>

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-blue-600">{details.title}</h1>

      {details.imageUrl && (
        <img
          src={details.imageUrl}
          alt={details.title}
          className="w-full h-96 object-cover rounded mb-6"
        />
      )}

      <p className="text-lg text-gray-800 mb-4">{details.description}</p>

      <p className="text-gray-600 mb-2">
        <strong>Category:</strong> {details.category}
      </p>

      <p className="text-gray-600">
        <strong>Author:</strong> {details.author}
      </p>
    </div>
  )
}

export default Home1
