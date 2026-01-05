import React from "react";
import styled from "styled-components";
import PropTypes from "prop-types";
const PageContainer = styled.div`
  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const Header = styled.div`
  margin-bottom: 0px;
`;

const Title = styled.h1`
  font-size: 26px;
  font-weight: 600;
  color: #7ac753;
  margin: 20px 0;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;

const TabsContainer = styled.div`
  display: inline-flex;
  gap: 12px;
  margin-bottom: 30px;
  overflow-x: auto;
  padding-bottom: 8px;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid #667066;
  border-radius: var(--r-sm);
  padding: 10px;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    height: 4px;
  }

  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 2px;
  }

  &::-webkit-scrollbar-thumb {
    background: #7ac753;
    border-radius: 2px;
  }
`;

const Tab = styled.button`
  background: ${(props) =>
        props.$active
            ? "linear-gradient(180deg, #3b9b00 3.17%, #9ef837 100%)"
            : "transparent"};
  border: ${(props) => (props.$active ? "none" : "")};
  border-radius: var(--r-sm);
  box-shadow: ${(props) =>
        props.$active
            ? "0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #c9ffb1, inset 0px -4px 0px #48ae25"
            : "none"};
  padding: 10px 24px;
  color: ${(props) => (props.$active ? "#ffffff" : "#7AC753")};
  font-weight: 600;
  font-size: 16px;
  line-height: 19px;
  text-align: center;
  text-shadow: ${(props) =>
        props.$active ? "0px 2px 3px rgba(45, 114, 13, 0.6)" : "none"};
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;

  &:hover {
    background: ${(props) =>
        props.$active
            ? "linear-gradient(180deg, #3b9b00 3.17%, #9ef837 100%)"
            : "rgba(122, 199, 83, 0.1)"};
  }
`;

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  width: 100%;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #97b588;
  font-size: 16px;
  grid-column: 1 / -1;
`;

/**
 * TabsGridLayout - Reusable layout component for pages with tabs and grid of cards
 * Used by Promotions and Blog pages
 *
 * @param {string} title - Page title
 * @param {Array} tabs - Array of tab objects { id, label }
 * @param {string} activeTab - Currently active tab id
 * @param {function} onTabChange - Callback when tab changes
 * @param {Array} items - Items to display in grid
 * @param {function} renderCard - Function to render each card (item) => JSX
 * @param {string} emptyMessage - Message to show when no items
 * @param {string} containerClassName - Optional class for container
 */
const TabsGridLayout = ({
    title,
    tabs,
    activeTab,
    onTabChange,
    items,
    renderCard,
    emptyMessage = "No items available.",
    containerClassName = "",
}) => {
    return (
        <div className="">
            <PageContainer className={`custom-container ${containerClassName}`}>
                <Header>
                    <Title className="page-title">{title}</Title>
                    <TabsContainer className="page-tabs flex overflow-x-auto max-w-full">
                        
                          {tabs.map((tab) => (
                            <Tab
                                key={tab.id}
                                $active={activeTab === tab.id}
                                onClick={() => onTabChange(tab.id)}
                            >
                                {tab.label}
                            </Tab>
                        ))}
                        
                    </TabsContainer>
                </Header>

                <GridContainer>
                    {items.length > 0 ? (
                        items.map((item) => renderCard(item))
                    ) : (
                        <EmptyState>{emptyMessage}</EmptyState>
                    )}
                </GridContainer>
            </PageContainer>
        </div>
    );
};

TabsGridLayout.propTypes = {
    title: PropTypes.string.isRequired,
    tabs: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.string.isRequired,
            label: PropTypes.string.isRequired,
        })
    ).isRequired,
    activeTab: PropTypes.string.isRequired,
    onTabChange: PropTypes.func.isRequired,
    items: PropTypes.array.isRequired,
    renderCard: PropTypes.func.isRequired,
    emptyMessage: PropTypes.string,
    containerClassName: PropTypes.string,
};

export default TabsGridLayout;
