import React from "react";
import { useParams, Link } from "react-router-dom";
import styled from "styled-components";
import DOMPurify from "dompurify";
import { Facebook, Twitter } from "lucide-react";
import { BLOG_POSTS } from "../../../assets/MockData/blogPosts";
import BackButton from "../../Common/BackButton/BackButton";
import { ROUTES } from "../../../constants/routes";

const PageContainer = styled.div``;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #7ac753;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  margin-bottom: 20px;
  padding: 8px 16px;
  background: rgba(122, 199, 83, 0.1);
  border: 1px solid #355421;
  border-radius: var(--r-sm);
  transition: all 0.2s;

  &:hover {
    background: rgba(122, 199, 83, 0.2);
    border-color: #7ac753;
  }

  svg {
    width: 16px;
    height: 16px;
  }

  .blog-description {
    max-width: 860px;
  }
`;

const Header = styled.div`
  // margin-bottom: 24px;
`;

const Title = styled.h1`
  font-size: 28px;
  font-weight: 700;
  color: #7ac753;
  margin: 0 0 10px 0;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

const MetaRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
`;

const DateText = styled.p`
  font-size: 15px;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
  font-weight: 500;
  background: #16151780;
  padding: 2px 16px;
  border-radius: 20px;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 12px;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    color: #fff;
    transition: all 0.2s;

    &:hover {
      background: rgba(122, 199, 83, 0.2);
      color: #7ac753;
    }
  }
`;

const FeaturedImage = styled.div`
  width: 100%;
  // max-width: 400px;
  border-radius: 16px;
  overflow: hidden;
  margin: 0 auto 32px auto;

  img {
    width: 100%;
    height: auto;
    display: block;
  }
`;

const Content = styled.div`
  background: linear-gradient(
    270.03deg,
    rgba(17, 95, 0, 0.15) -154.88%,
    rgba(129, 129, 129, 0.15) -10.36%,
    rgba(64, 150, 45, 0.15) 155.58%
  );
  border: 1px solid #355421;
  border-radius: 8px;
  padding: 40px;
  color: #ffffff;
  font-size: 16px;
  line-height: 1.7;

  @media (max-width: 768px) {
    padding: 20px;
    font-size: 15px;
  }

  h2 {
    color: #7ac753;
    font-size: 24px;
    font-weight: 600;
    margin: 0 0 0px 0;

    &:first-child {
      margin-top: 0;
    }
  }

  h3 {
    color: #7ac753;
    font-size: 28px;
    font-weight: 600;
    margin: 0px 0 0px 0;
  }

  p {
    margin: 0 0 20px 0;
    color: #97b588;
    font-size: 16px;
    line-height: 1.6;
  }

  ul,
  ol {
    margin: 0 0 24px 0;
    padding-left: 24px;
    color: #97b588;
    font-size: 16px;
    line-height: 1.6;
  }

  li {
    margin-bottom: 12px;
    list-style-type: disc;
  }

  a {
    color: #7ac753;
    text-decoration: underline;
    transition: color 0.2s;

    &:hover {
      color: #9ef837;
    }
  }

  img {
    max-width: 100%;
    border-radius: 8px;
    // margin: 24px 0;
  }
  
  .videobox {
    iframe {
      box-shadow: 0px 0px 8px 2px rgba(114, 255, 0, 0.6),
        0px 4px 10px rgba(0, 0, 0, 0.25);
      border-radius: 6px;
    }
  }
`;

const NotFound = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #97b588;
  font-size: 18px;
`;

const BlogDetail = () => {
    const { slug } = useParams();

    // Find the blog post by slug
    const blog = BLOG_POSTS.find((post) => post.slug === slug);

    if (!blog) {
        return (
            <PageContainer className="custom-container">
                <BackLink to="/blog">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
                    </svg>
                    Back to Blog
                </BackLink>
                <NotFound>Blog post not found.</NotFound>
            </PageContainer>
        );
    }

    // Sanitize HTML content
    const sanitizedContent = DOMPurify.sanitize(blog.content);

    return (
        <PageContainer className="custom-container blog-description">
            <BackButton to={ROUTES.BLOG} title={blog.title} />

            <Content className="stake-card">
                <Header>
                    <Title>{blog.title}</Title>
                    <MetaRow>
                        <DateText>Raypto - {blog.date}</DateText>
                        {/* <SocialLinks>
                            <a href="#" aria-label="Share on Facebook">
                                <Facebook size={18} />
                            </a>
                            <a href="#" aria-label="Share on Twitter">
                                <Twitter size={18} />
                            </a>
                        </SocialLinks> */}
                    </MetaRow>
                </Header>

                <FeaturedImage>
                    <img src={blog.image} alt={blog.title} />
                </FeaturedImage>

                <div dangerouslySetInnerHTML={{ __html: sanitizedContent }} />
            </Content>
        </PageContainer>
    );
};

export default BlogDetail;
