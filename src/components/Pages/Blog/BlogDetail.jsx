import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import styled from "styled-components";
import DOMPurify from "dompurify";
import { BLOG_POSTS } from "../../../assets/MockData/blogPosts";
import BackButton from "../../Common/BackButton/BackButton";
import { ROUTES } from "../../../constants/routes";

const PageContainer = styled.div`
`;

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
`;

const Header = styled.div`
  // margin-bottom: 24px;
`;

const CategoryBadge = styled.span`
  display: inline-block;
  background: rgba(122, 199, 83, 0.2);
  color: #7ac753;
  padding: 6px 12px;
  border-radius: var(--r-sm);
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  margin-bottom: 12px;
`;

const Title = styled.h1`
  font-size: 28px;
  font-weight: 700;
  color: #7ac753;
  margin: 0 0 12px 0;
  line-height: 1.3;

  @media (max-width: 768px) {
    font-size: 22px;
  }
`;

const DateText = styled.p`
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
  margin: 0;
`;

const FeaturedImage = styled.div`
  width: 100%;
  border-radius: 12px;
  overflow: hidden;
  margin-bottom: 32px;
  border: 1px solid #355421;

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
  padding: 32px;
  color: #ffffff;
  font-size: 16px;
  line-height: 1.7;

  @media (max-width: 768px) {
    padding: 20px;
    font-size: 15px;
  }

  .stake-card {
    padding: 24px;
  }

  /* Layout */
  .stake-wrapper {
    display: flex;
    gap: 20px; 
    border-radius: 12px; 
  }

  /* Image */
  .stake-image {
    flex-shrink: 0;
  }

  .stake-image img {
    width: 120px;
    height: auto;
    border-radius: 8px;
    display: block;
    box-shadow: 0px 0px 8px 2px rgba(114, 255, 0, 0.6), 0px 4px 10px rgba(0, 0, 0, 0.25);
    border-radius: 6px;
    margin-top:10px;
  }

  /* Content */
  .stake-content {
    flex: 1;
  }

  h2 {
    color: #7ac753;
    font-size: 22px;
    font-weight: 600;
    margin: 32px 0 16px 0;

    &:first-child {
      margin-top: 0;
    }
  }

  h3 {
    color: #7ac753;
    font-size: 18px;
    font-weight: 600;
    margin: 24px 0 12px 0;
  }

  p {
    margin: 0 0 16px 0;
    color: #97B588;
    font-size: 16px;
    line-height: 1.4;
  }

  ul,
  ol {
    margin: 0 0 16px 0;
    padding-left: 24px;
    color: #97B588;
    font-size: 16px;
    line-height: 1.4;
  }

  li {
    margin-bottom: 8px;
  }

  a {
    color: #97B588;
    text-decoration: underline;

    &:hover {
      color: #97B588;
    }
  }

  img {
    max-width: 100%;
    border-radius: 8px;
    // margin: 24px 0;
  }
  .videobox{
    iframe{
      box-shadow: 0px 0px 8px 2px rgba(114, 255, 0, 0.6), 0px 4px 10px rgba(0, 0, 0, 0.25);
      border-radius: 6px; 
    }
  }
`;

const NotFound = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #97B588;
  font-size: 18px;
`;

const BlogDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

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
      <BackButton to={ROUTES.BLOG} title={"New Slot Games & Bet Bonuses at Raypto.com - Dec 05th 2025"} />
      <Content className="stake-card">
        <div className="stake-wrapper">
          <div className="flex items-start max-w-max stake-image">
            <img src={blog.image} alt={blog.title} />
          </div> 
        
          <div className="stake-content">
            <Header>
              <Title>
                Weekly Raypto Overview: Hottest Casino Games, Sport Promos & Bonuses
              </Title>
              {/* <DateText>{blog.date}</DateText> */}
            </Header>
            <p>
            Have you tied your fortune read in our latest Raypto Originals? Our
            Tarot casino game has been a huge hit since its release, revealing
            mystical wins worth up to 5,000x right here on Raypto! Featuring a
            beautifully designed 78-card deck containing 22 Major Arcana and 56
            Minor Arcana cards, you are bound to be mesmerized by the allure of
            the cards. Study up on our tips and tricks for playing Tarot and start
            winning big today!
            </p>
          </div>
        </div>

          <p>
          Have you had your fortune read in our latest Raypto
          Originals? Our Tarot casino game has been a huge hit since its
          release, revealing mystical wins worth up to 5,000x right here on
          Raypto! Featuring a beautifully designed 78-card deck containing 22
          Major Arcana and 56 Minor Arcana cards, you are bound to be mesmerized
          by the allure of the cards. Study up on our tips and tricks for
          playing Tarot and start winning big today!
        </p>
        <p>
          On the topic of amazing casino games, Raypto Casino is bringing the
          heat with over 20 new great games this week for you to enjoy! Visit
          our vast library of live dealer games, online table games, and games
          only found on Raypto to get you started. From our penny slot options or
          table games such as our online Raypto Poker to popular slot titles with
          mega jackpots and free spin bonuses, you will never run out of fun
          options at Raypto!
        </p>

        <p>
          Raypto Sportsbook crashes into the arena with the latest exclusive
          betting odds and promotions across all your favourite sports this
          week! Drop multi bets on any combination of the biggest sports events
          from rugby and hockey to Esports tournaments like Valorant and League
          of Legends. Place live bets as you watch sports live for free on our
          platform today!
        </p>
        {/* <FeaturedImage>
          <img src={blog.image} alt={blog.title} />
        </FeaturedImage> */}

        <div className="videobox flex items-center justify-center py-4 pb-8">
          <iframe
            className="max-w-[560px] max-h-[315px] aspect-video w-full h-full"
            src="https://www.youtube.com/embed/KsSkeh7yxIY?si=f7TIes8QPymDk2Z8&amp;controls=0"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          >
          </iframe>
        </div>
        <div>
          <p>
            On the topic of amazing casino games, Raypto Casino is bringing the
            heat with over 20 new great games this week for you to enjoy! Visit
            our vast library of live dealer games, online table games, and games
            only found on Raypto to get you started. From our penny slot options or
            table games such as our online Raypto Poker to popular slot titles with
            mega jackpots and free spin bonuses, you will never run out of fun
            options at Raypto!
          </p>

          <p>
            Raypto Sportsbook crashes into the arena with the latest exclusive
            betting odds and promotions across all your favourite sports this
            week! Drop multi bets on any combination of the biggest sports events
            from rugby and hockey to Esports tournaments like Valorant and League
            of Legends. Place live bets as you watch sports live for free on our
            platform today!
          </p>
        </div>

        
      </Content>
    </PageContainer>
  );
};

export default BlogDetail;
