import React, { useState, useEffect } from 'react'; // Import React hooks for state and effects
import { useMatch } from 'react-router-dom'; // useMatch extracts URL params in React Router v6
import './index.css'; // Import component-specific styles

/**
 * Custom CSS Spinner — no external library needed.
 * Pure CSS border animation, works in all browsers.
 * We define it as its own tiny component to keep JSX clean.
 */
const Spinner = () => (
  <div className="loading-container">
    <div className="custom-spinner" role="status" aria-label="Loading blog details..." />
    <p className="loading-text">Loading blog details...</p>
  </div>
);

/**
 * BlogItemDetails Component - Functional Component
 *
 * This component displays detailed information about a single blog post.
 * It fetches blog data based on the ID from URL parameters and renders
 * the complete blog post with author details and content.
 *
 * Features:
 * - Dynamic data fetching based on URL parameter (id)
 * - Loading state with spinner animation
 * - Author information with profile picture
 * - Blog content display with image
 * - Responsive design for blog details
 *
 * URL Structure: /blogs/:id
 * Example: /blogs/123
 */
const BlogItemDetails = () => {
  // useMatch extracts URL parameters in React Router v6
  // match.params.id contains the blog ID from the URL
  const match = useMatch('/blogs/:id');
  console.log(match);

  // Destructure match to get URL parameters
  // match.params.id contains the blog ID from the URL
  const { params } = match || {};
  const { id } = params || {};

  // useState hook to manage component state
  // blogData: object to store the fetched blog details
  // isLoading: boolean to track loading state
  // error: string to store any error messages
  const [blogData, setBlogData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * useEffect hook - Runs when component mounts or when dependencies change
   * Fetches blog data based on the ID from URL parameters
   *
   * Dependency array: [id] means this effect runs when the ID changes
   * This replaces componentDidMount and componentDidUpdate
   */
  useEffect(() => {
    const fetchBlogItemData = async () => {
      try {
        // Set loading state to true while fetching data
        setIsLoading(true);
        setError(null); // Clear any previous errors

        // API endpoint using the ID from URL parameters
        // Example: https://apis.ccbp.in/blogs/123
        const API_URL = `https://apis.ccbp.in/blogs/${id}`;

        console.log('Fetching blog data from:', API_URL); // Debug: Log API URL

        // Make GET request to the API
        const response = await fetch(API_URL);

        // Check if the response was successful
        if (!response.ok) {
          throw new Error(`Failed to fetch blog: ${response.status} ${response.statusText}`);
        }

        // Parse the JSON response data
        const data = await response.json();

        console.log('Raw blog data:', data); // Debug: Log raw API response

        // Data transformation - Extract and format only the needed fields
        // This creates a cleaner data structure for our component
        const updatedData = {
          title: data.title,          // Blog post title
          imageUrl: data.image_url,   // URL for the main blog image
          content: data.content,      // Blog post content/body
          avatarUrl: data.avatar_url, // URL for author's profile picture
          author: data.author,        // Author's name
        };

        // Update state with the formatted data
        setBlogData(updatedData);
        setIsLoading(false); // Set loading to false when data is ready

        console.log('Formatted blog data:', updatedData); // Debug: Log formatted data

      } catch (err) {
        // Comprehensive error handling
        console.error('Error fetching blog item:', err);
        setError(err.message); // Store error message for display
        setIsLoading(false);   // Stop loading even if there's an error
      }
    };

    // Execute the fetch function
    fetchBlogItemData();

    // Cleanup function - runs when component unmounts
    // Good practice for canceling ongoing requests
    return () => {
      console.log('BlogItemDetails component unmounting');
    };

  }, [id]); // Dependency on ID - refetch data if ID changes

  /**
   * renderBlogItemDetails function - Renders the blog details
   * Extracts data from state and formats it for display
   *
   * Uses object destructuring for cleaner code
   * Returns JSX for the blog content
   */
  const renderBlogItemDetails = () => {
    // Destructure blogData for easier access
    const { title, imageUrl, content, avatarUrl, author } = blogData;

    // Handle case where data might be incomplete
    if (!title) {
      return <div className="error-message">Blog not found or data incomplete</div>;
    }

    return (
      <div className="blog-info">

        {/* blog-post-header wraps title + author — padded section above the image */}
        <div className="blog-post-header">

          {/* Blog Title - Main heading for the blog post */}
          <h2 className="blog-details-title">{title}</h2>

          {/* Author Details Section - Shows who wrote the blog */}
          <div className="author-details">
            <img
              className="author-pic"
              src={avatarUrl}
              alt={author}
              onError={(e) => {
                // Handle broken image URL — hide broken img, show name text
                e.target.style.display = 'none';
                e.target.nextElementSibling.style.display = 'block';
              }}
            />
            {/* Fallback text if image fails to load */}
            <p className="details-author-name" style={{ display: 'none' }}>{author}</p>
            <p className="details-author-name">{author}</p>
          </div>

        </div>

        {/* Main Blog Image - full width, no side padding so it stretches edge-to-edge */}
        <img
          className="blog-image"
          src={imageUrl}
          alt={title}
          onError={(e) => {
            // Handle broken image URL
            e.target.style.display = 'none';
          }}
        />

        {/* Blog Content - Main body text below the image */}
        <p className="blog-content">{content}</p>

      </div>
    );
  };

  /**
   * Render method - Returns the JSX to be displayed
   * Uses conditional rendering based on loading and error states
   */
  return (
    <div className="blog-container">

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

      {/* Success State: Render blog details when data is loaded */}
      {!isLoading && !error && (
        <>
          {blogData.title ? (
            renderBlogItemDetails()
          ) : (
            <div className="empty-state">
              <p>No blog data available.</p>
            </div>
          )}
        </>
      )}

      {/* Debug Info - Only show in development environment */}
      {process.env.NODE_ENV === 'development' && (
        <div className="debug-info">
          <pre>{JSON.stringify({ isLoading, blogData, error }, null, 2)}</pre>
        </div>
      )}

    </div>
  );
};

export default BlogItemDetails;