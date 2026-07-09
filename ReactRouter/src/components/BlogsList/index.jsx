import React, { useState, useEffect } from 'react'; // Import useState and useEffect hooks

import BlogItem from '../BlogItem'; // Import BlogItem component for rendering individual blogs
import './index.css'; // Import component-specific styles

/**
 * Custom CSS Spinner — no external library needed.
 * Pure CSS border animation, works in all browsers.
 * We define it as its own tiny component to keep JSX clean.
 */
const Spinner = () => (
  <div className="loading-container">
    <div className="custom-spinner" role="status" aria-label="Loading blogs..." />
    <p className="loading-text">Loading blogs...</p>
  </div>
);

/**
 * BlogsList Component - Functional Component
 *
 * This component fetches and displays a list of blog posts from an API.
 * It handles loading states, error management, and renders BlogItem components.
 *
 * Features:
 * - Loading spinner while fetching data
 * - Data transformation and formatting
 * - Error handling for failed requests
 * - Responsive blog list display
 */
const BlogsList = () => {
  // useState hook to manage component state
  // isLoading: tracks whether data is currently being fetched
  // blogsData: array to store the formatted blog data
  const [isLoading, setIsLoading] = useState(true);
  const [blogsData, setBlogsData] = useState([]);
  const [error, setError] = useState(null); // Added error state for better error handling

  /**
   * useEffect hook - Runs once when component mounts
   * This is where we fetch the blog data from the API
   *
   * Dependency array: [] means this effect runs only once on mount
   * This replaces componentDidMount in class components
   */
  useEffect(() => {
    const fetchBlogsData = async () => {
      try {
        // Set loading state to true while fetching
        setIsLoading(true);
        setError(null); // Clear any previous errors

        // API endpoint for fetching blog data
        const API_URL = 'https://apis.ccbp.in/blogs';

        // Make GET request to the API
        const response = await fetch(API_URL);

        // Check if response is successful (status code 200-299)
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        // Parse JSON response data
        const data = await response.json();

        console.log('Raw API Response:', data); // Debug: Log raw data

        // Data transformation - Map and format the API response
        // This creates a cleaner, more predictable data structure
        const formattedData = data.map(eachItem => ({
          id: eachItem.id,              // Unique identifier for each blog
          title: eachItem.title,        // Blog post title
          imageUrl: eachItem.image_url, // URL for blog post image
          avatarUrl: eachItem.avatar_url, // URL for author profile picture
          author: eachItem.author,      // Author name
          topic: eachItem.topic,        // Blog category/topic
        }));

        // Update state with formatted data
        setBlogsData(formattedData);
        setIsLoading(false); // Set loading to false when data is ready

        console.log('Formatted Blog Data:', formattedData); // Debug: Log formatted data

      } catch (err) {
        // Error handling - catch any errors during fetch/parsing
        console.error('Error fetching blog data:', err);
        setError(err.message); // Set error state with error message
        setIsLoading(false);   // Stop loading even if there's an error
      }
    };

    // Execute the fetch function
    fetchBlogsData();

    // Cleanup function (optional but good practice)
    // This runs when component unmounts
    return () => {
      console.log('BlogsList component unmounting');
    };

  }, []); // Empty dependency array - runs only once on mount

  /**
   * Render method - Returns JSX to be displayed
   * Uses conditional rendering based on loading state
   */
  return (
    <div className="blog-list-container">

      {/* Loading State: Show custom spinner while fetching data */}
      {isLoading && <Spinner />}

      {/* Error State: Show error message if fetch failed */}
      {error && (
        <div className="error-container">
          <div className="error-content">
            <h3 className="error-title">Oops! Something went wrong</h3>
            <p className="error-message">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="retry-button"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Success State: Render blog list when data is loaded */}
      {!isLoading && !error && (
        <>
          <h2 className="blogs-title">Latest Blog Posts</h2>
          {blogsData.length > 0 ? (
            <div className="blog-grid">
              {blogsData.map(item => (
                <BlogItem
                  blogData={item} // Pass individual blog data as prop to BlogItem
                  key={item.id}   // React key prop for efficient rendering
                   // React uses this for internal tracking only  we should passs
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>No blogs available at the moment.</p>
            </div>
          )}
        </>
      )}

      {/* Debug: Show current state (remove in production) */}
      {process.env.NODE_ENV === 'development' && (
        <div className="debug-info">
          <p>isLoading: {String(isLoading)} | blogsData length: {blogsData.length} | error: {error ?? 'none'}</p>
        </div>
      )}

    </div>
  );
};

export default BlogsList;