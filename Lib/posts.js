// Import remark, a library for processing markdown
import { remark } from 'remark';
// Import the plugin that converts markdown to HTML
import html from 'remark-html';
// Import Node.js file system module (to read/write files)
import fs from 'fs';
// Import Node.js path module (to work with file and directory paths)
import path from 'path';
// Import gray-matter (to parse front matter from markdown files)
import matter from 'gray-matter';

// Define the absolute path to the "posts" directory
const postsDirectory = path.join(process.cwd(), 'posts');

// Function to get all posts data, sorted by date
export function getSortedPostsData() {
  // Get file names under /posts
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames.map((fileName) => {
    // Remove ".md" from file name to get id
    const id = fileName.replace(/\.md$/, '');
 
    // Read markdown file as string
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
 
    // Use gray-matter to parse the post metadata section
    const matterResult = matter(fileContents);
 
    // Combine the data with the id
    return {
      id,
      ...matterResult.data,
    };
  });
  // Sort posts by date
  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}
 // This function at the bottom. It will return the list of file names (excluding .md) in the posts directory
export function getAllPostIds() {
 // Read file names in the posts directory
  const fileNames = fs.readdirSync(postsDirectory);
 
  // Returns an array that looks like this:
  // [
  //   {
  //     params: {
  //       id: 'ssg-ssr'
  //     }
  //   },
  //   {
  //     params: {
  //       id: 'pre-rendering'
  //     }
  //   }
  // ]
 // Map file names into objects with the required { params: { id } } shape
  return fileNames.map((fileName) => {
    return {
      params: {
        // Strip ".md" to get the ID
        id: fileName.replace(/\.md$/, ''),
      },
    };
  });
}


// This function fetches the data for a specific post based on its ID
// It reads the corresponding markdown file and extracts its content and metadata
export async function getPostData(id) {
  // Build the full path to the markdown file for this ID
  const fullPath = path.join(postsDirectory, `${id}.md`);
  // Read the markdown file’s content
  const fileContents = fs.readFileSync(fullPath, 'utf8');
 
  // Use gray-matter to parse the post metadata section
  const matterResult = matter(fileContents);
 
  // Use remark to convert markdown into HTML string
  const processedContent = await remark()
    .use(html)
    .process(matterResult.content);
  const contentHtml = processedContent.toString();
 
  // Combine the data with the id and contentHtml
  return {
    id,
    contentHtml,
    ...matterResult.data,
  };
}