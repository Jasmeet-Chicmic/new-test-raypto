import React, {useState, useMemo} from "react";
import {useNavigate} from "react-router-dom";
import {useTranslation} from "react-i18next";
import TabsGridLayout from "../../Common/TabsGridLayout/TabsGridLayout";
import PromotionCard from "../../Common/PromotionCard/PromotionCard";
import {
 BLOG_POSTS,
 getLocalizedContent,
} from "../../../assets/MockData/blogPosts";

const Blog = () => {
 const navigate = useNavigate();
 const {t, i18n} = useTranslation();
 const [activeTab, setActiveTab] = useState("all");
 const currentLang = i18n.language?.split("-")[0] || "en"; // Handle 'en-US' format

 // Blog tabs with translation keys
 const BLOG_TABS = useMemo(
  () => [
   {id: "all", label: t("blog.tabs.all")},
   {id: "crypto", label: t("blog.tabs.crypto")},
   {id: "how-to", label: t("blog.tabs.howTo")},
   {id: "casino", label: t("blog.tabs.casino")},
   {id: "news", label: t("blog.tabs.news")},
   {id: "poker", label: t("blog.tabs.poker")},
   {id: "other", label: t("blog.tabs.other")},
  ],
  [t]
 );

 // Filter blog posts based on active tab
 const filteredPosts = useMemo(() => {
  if (activeTab === "all") {
   return BLOG_POSTS;
  }
  return BLOG_POSTS.filter((post) => {
   if (Array.isArray(post.category)) {
    return post.category.includes(activeTab);
   }
   return post.category === activeTab;
  });
 }, [activeTab]);

 const handleCardClick = (blog) => {
  navigate(`/blog/${blog.slug}`);
 };

 // Transform blog data to promotion card format with localized content
 const renderBlogCard = (blog) => (
  <PromotionCard
   key={blog.id}
   promotion={{
    id: blog.id,
    title: getLocalizedContent(blog.title, currentLang),
    subtitle: getLocalizedContent(blog.subtitle, currentLang),
    date: blog.date,
    image: blog.image,
   }}
   onClick={() => handleCardClick(blog)}
  />
 );

 return (
  <TabsGridLayout
   title={t("blog.title")}
   tabs={BLOG_TABS}
   activeTab={activeTab}
   onTabChange={setActiveTab}
   items={filteredPosts}
   renderCard={renderBlogCard}
   emptyMessage={t("blog.emptyMessage")}
   containerClassName="page-blog"
  />
 );
};

export default Blog;
