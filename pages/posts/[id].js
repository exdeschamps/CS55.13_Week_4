// Import a CSS module with utility styles
import utilStyles from '../../styles/utils.module.css';
// Import the <Head> component from Next.js (lets you change <head> tags like <title>)
import Head from 'next/head';
// Import the custom Layout component to wrap around the page’s content
import Layout from '../../components/layout';
// This imports the layout component to wrap around the post content
import { getAllPostIds, getPostData } from '../../lib/posts';
// Import a CSS module with styles specific to the post page
import styles from '../../styles/post.module.css';
// Import the custom Date component for formatting dates
import Date from '../../components/date';
 


// Special Next.js function: runs at build time to fetch data for a single post
export async function getStaticProps({ params }) {
  // Add the "await" keyword like this:
  const postData = await getPostData(params.id);
 
  // Return an object with props (data) that will be passed to the page component
  return {
    props: {
      postData,
    },
  };
}
 // Special Next.js function: tells Next.js which dynamic routes to pre-render
export async function getStaticPaths() {
 // Get all possible post IDs (e.g., filenames in /posts folder)
    const paths = getAllPostIds();
  // Return an array of paths and set fallback to false 
  // (meaning: if a path isn’t returned here, show a 404 page)
    return {
    paths,
    fallback: false,
  };
}

// This function at the bottom. It will return the list of file names (excluding .md) in the posts directory
// This is a page that shows an individual blog post based on the ID in the URL
// The file name uses square brackets ([id]) to indicate that it's dynamic
export default function Post({ postData }) {
  return (
    <Layout>
      <Head>
        <title>{postData.title}</title>
      </Head>
      <article>
        <h1 className={utilStyles.headingXl}>{postData.title}</h1>
        <div className={utilStyles.lightText}>
          <Date dateString={postData.date} />
        </div>
        <div dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
      </article>
    </Layout>
  );
}