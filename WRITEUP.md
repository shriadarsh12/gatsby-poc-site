What I Built
1. Environment Setup

Installed Node.js (LTS version - Node 20)

Faced version compatibility issues with newer Node versions, so I configured nvm-windows to switch to Node 20

Used npx gatsby instead of global CLI

Created project using gatsby-starter-default

This helped me understand how Gatsby initializes a project and handles configuration files.

2. Pages and Navigation

I created the following custom pages:

/about

/contact

/blog

Then I modified src/components/header.js to add navigation links:

Home

About

Contact

Blog

This allowed smooth routing using Gatsby’s <Link> component.

3. MDX Blog Setup

To implement blog functionality:

Created a content/ folder

Added two MDX posts with frontmatter:

title

date

tags

Configured:

gatsby-source-filesystem

gatsby-plugin-mdx

Then I created a /blog page where I used a GraphQL query to fetch MDX posts dynamically and display:

Post title

Date

Tags

This helped me understand how Gatsby connects filesystem data with GraphQL.

4. GraphQL Usage

I used Gatsby’s GraphiQL explorer at:

http://localhost:8000/___graphql


Example query I used:

{
  allMdx {
    nodes {
      frontmatter {
        title
        date
        tags
      }
    }
  }
}


Using this query, I fetched all blog posts and rendered them dynamically on the blog page.

This gave me practical understanding of how Gatsby builds its data layer.

5. Image Optimization

I used gatsby-plugin-image and implemented StaticImage.

Benefits I observed:

Automatic resizing

Lazy loading

Better performance

Optimized formats

This showed how Gatsby handles performance optimization internally.

6. Production Build

I tested production mode using:

npx gatsby build
npx gatsby serve


Verified that:

All pages load correctly

Blog posts render properly

Images are optimized

Static build works as expected

Challenges Faced
1. Node Version Issue

Initially, the latest Node version caused build errors.
I solved this by installing nvm-windows and switching to Node 20.

2. Gatsby CLI Not Recognized

Global CLI was not working properly.
I switched to using:

npx gatsby

3. Cache Issues

Sometimes changes were not reflecting.
Running:

npx gatsby clean


resolved the issue.

Technologies Used

Gatsby.js

React

GraphQL

MDX

Node.js (v20)

gatsby-plugin-image

gatsby-plugin-sharp

gatsby-source-filesystem

Learning Outcome

From this POC, I gained:

Clear understanding of Static Site Generation (SSG)

Practical experience with GraphQL

MDX content integration

Image optimization techniques

Debugging environment issues

Better understanding of Gatsby project structure

Conclusion

This POC helped me understand how Gatsby works internally and how static websites can be generated efficiently using GraphQL and filesystem-based content.

It strengthened my understanding of modern frontend tooling and static site architecture