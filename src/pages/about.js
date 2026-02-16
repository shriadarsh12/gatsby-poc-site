import * as React from "react"
import { Link } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"

export default function About() {
  return (
    <main style={{ padding: 24 }}>
      <h1>About Page</h1>

      <StaticImage
        src="../images/example.png"
        alt="Example"
        width={250}
        placeholder="blurred"
        style={{ marginBottom: 20 }}
      />

      <p>This is my Gatsby POC About page.</p>

      <Link to="/">Go Back Home</Link>
    </main>
  )
}
