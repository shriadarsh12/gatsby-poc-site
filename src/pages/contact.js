import * as React from "react"
import { Link } from "gatsby"

export default function Contact() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Contact Page</h1>
      <p>Email: example@email.com</p>
      <Link to="/">Go Back Home</Link>
    </main>
  )
}
