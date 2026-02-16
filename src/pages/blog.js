import * as React from "react"
import { graphql, Link } from "gatsby"

export default function Blog({ data }) {
  const posts = data.allMdx.nodes

  return (
    <main style={{ padding: 24 }}>
      <h1>Blog</h1>

      <ul>
        {posts.map(post => (
          <li key={post.id} style={{ marginBottom: 12 }}>
            <strong>{post.frontmatter.title}</strong>
            <div style={{ fontSize: 14, opacity: 0.8 }}>
              {post.frontmatter.date} | {(post.frontmatter.tags || []).join(", ")}
            </div>
          </li>
        ))}
      </ul>

      <Link to="/">← Back Home</Link>
    </main>
  )
}

export const query = graphql`
  {
    allMdx(sort: { frontmatter: { date: DESC } }) {
      nodes {
        id
        frontmatter {
          title
          date(formatString: "YYYY-MM-DD")
          tags
        }
      }
    }
  }
`
