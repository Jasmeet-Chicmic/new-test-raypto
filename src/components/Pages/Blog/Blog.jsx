import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import TabsGridLayout from "../../Common/TabsGridLayout/TabsGridLayout";
import PromotionCard from "../../Common/PromotionCard/PromotionCard";
import { BLOG_POSTS } from "../../../assets/MockData/blogPosts";

const BLOG_TABS = [
    { id: "all", label: "All Blogs" },
    { id: "crypto", label: "Crypto" },
    { id: "how-to", label: "How to Guides" },
    { id: "casino", label: "Casino" },
    { id: "news", label: "Raypto News" },
    { id: "poker", label: "Poker" },
    { id: "other", label: "Other" },
];

const Blog = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("all");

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

    // Transform blog data to promotion card format
    const renderBlogCard = (blog) => (
        <PromotionCard
            key={blog.id}
            promotion={{
                id: blog.id,
                title: blog.title,
                subtitle: blog.subtitle,
                date: blog.date,
                image: blog.image,
            }}
            onClick={() => handleCardClick(blog)}
        />
    );

    return (
        <TabsGridLayout
            title="Blog"
            tabs={BLOG_TABS}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            items={filteredPosts}
            renderCard={renderBlogCard}
            emptyMessage="No blog posts available in this category."
            containerClassName="page-blog"
        />
    );
};

export default Blog;
