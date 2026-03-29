import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { CircularProgress } from "@mui/material";
import { category } from "../utils/data";
import CollageBg from "../utils/Images/collage-bg.jpg";
import FashionDecodedBg from "../utils/Images/Fashion_decoded.png";
import HeaderImg from "../utils/Images/Header.png";
import ProductCategoryCard from "../components/cards/ProductCategoryCard";
import ProductCard from "../components/cards/ProductCard";
import { getAllProducts } from "../api";
import { useNavigate } from "react-router-dom";

const revealUp = `
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const slowFloat = `
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
  100% {
    transform: translateY(0px);
  }
`;

const tickerMove = `
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-50%);
  }
`;

const Container = styled.div`
  padding: 18px 30px 200px;
  height: calc(100vh - 64px);
  overflow-y: scroll;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 26px;

  @media (max-width: 768px) {
    padding: 14px 12px 180px;
  }

  background: 
    linear-gradient(rgba(251, 247, 240, 0.82), rgba(245, 238, 225, 0.92)),
    url(${CollageBg});

  background-size: cover;
  background-position: center;
  background-attachment: fixed;
`;

const Section = styled.div`
  width: 100%;
  max-width: 1400px;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 22px;
  animation: ${revealUp} 700ms ease both;
`;

const HeroShowcase = styled.div`
  width: 100%;
`;

const HeroPanel = styled.div`
  border-radius: 24px;
  color: #fff;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: visible;
  box-shadow: 0 20px 48px rgba(60, 36, 23, 0.28);
  gap: 0;
  @media (max-width: 768px) {
    border-radius: 16px;
    gap: 0;
  }
`;

const HeroImageSection = styled.div`
  display: none;
`;

const HeroContentSection = styled.div`
  padding: 28px 40px;
  display: flex;
  flex-direction: column;
  position: relative;
  background: rgba(22, 24, 20, 0.96);
  gap: 0;
  border-radius: 24px 24px 0 0;
  box-shadow: none;
  @media (max-width: 768px) {
    padding: 20px 20px;
    border-radius: 16px 16px 0 0;
  }
`;

const HeaderImageSection = styled.div`
  position: relative;
  width: 100%;
  height: 600px;
  background:
    linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.3)),
    url(${HeaderImg});
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  border-radius: 0 0 24px 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  @media (max-width: 768px) {
    height: 440px;
    gap: 8px;
    border-radius: 0 0 16px 16px;
  }
`;

const SaleTitle = styled.h2`
  margin: 0;
  font-size: 76px;
  font-weight: 900;
  letter-spacing: -2.2px;
  color: #fff;
  text-shadow: 4px 8px 20px rgba(0, 0, 0, 0.6);
  @media (max-width: 768px) {
    font-size: 48px;
    letter-spacing: -1.5px;
  }
`;

const SaleSubtitle = styled.p`
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: rgba(255, 255, 255, 0.95);
  text-transform: uppercase;
  text-shadow: 2px 3px 8px rgba(0, 0, 0, 0.4);
  @media (max-width: 768px) {
    font-size: 12px;
  }
`;

const SaleButton = styled.button`
  margin-top: 16px;
  padding: 14px 36px;
  border: none;
  border-radius: 8px;
  background: #1a1a1a;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 220ms ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  &:hover {
    background: #2a2a2a;
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
  }
  @media (max-width: 768px) {
    padding: 12px 28px;
    font-size: 12px;
  }
`;

const HeroPanelContent = styled.div`
  position: relative;
  z-index: 1;
  flex: 1;
  width: min(1120px, 100%);
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

const HeroGlow = styled.div`
  position: absolute;
  top: -20%;
  right: -18%;
  width: 280px;
  height: 280px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 239, 208, 0.4), transparent 70%);
`;

const HeroTitle = styled.h1`
  margin: 0;
  max-width: 980px;
  font-size: 36px;
  letter-spacing: -0.8px;
  line-height: 1.2;
  color: rgba(255, 246, 232, 0.95);
  font-weight: 600;
  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

const HeroDesc = styled.p`
  display: none;
`;

const MoodStrip = styled.div`
  display: none;
`;

const MoodChip = styled.span`
  padding: 7px 12px;
  border-radius: 999px;
  font-size: 11px;
  letter-spacing: 0.05em;
  font-weight: 700;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: ${({ tone }) =>
    tone === "ivory"
      ? "rgba(197, 159, 102, 0.55)"
      : tone === "leaf"
      ? "rgba(57, 89, 63, 0.62)"
      : tone === "wine"
      ? "rgba(113, 43, 63, 0.58)"
      : "rgba(37, 49, 66, 0.58)"};
`;

const HeroActions = styled.div`
  display: none;
`;

const HeroAction = styled.button`
  border: none;
  border-radius: 999px;
  padding: 11px 22px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 220ms ease, opacity 220ms ease;
  background: ${({ variant }) => (variant === "ghost" ? "rgba(255, 245, 227, 0.2)" : "#f8ead6")};
  color: ${({ variant }) => (variant === "ghost" ? "#fff" : "#3f2f21")};
  border: ${({ variant }) => (variant === "ghost" ? "1px solid rgba(255,245,227,0.36)" : "none")};
  &:hover {
    transform: translateY(-2px);
    opacity: 0.92;
  }
`;

const FloatingCard = styled.div`
  display: none;
`;

const StudioPill = styled.span`
  border-radius: 999px;
  padding: 6px 10px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  border: 1px solid rgba(247, 228, 201, 0.55);
  background: rgba(44, 57, 43, 0.45);
  color: #fdf2de;
`;

const TickerSection = styled.div`
  width: 100%;
  max-width: 1400px;
  overflow: hidden;
  border-radius: 16px;
  border: 1px solid rgba(130, 98, 63, 0.25);
  background: rgba(254, 248, 238, 0.9);
`;

const TickerTrack = styled.div`
  width: max-content;
  display: flex;
  gap: 34px;
  padding: 12px 20px;
  animation: ${tickerMove} 18s linear infinite;
`;

const TickerItem = styled.span`
  font-size: 13px;
  letter-spacing: 0.08em;
  font-weight: 600;
  color: #6d5743;
`;

const MetricGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  @media (max-width: 920px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const MetricCard = styled.div`
  padding: 18px;
  border-radius: 16px;
  border: 1px solid rgba(130, 98, 63, 0.2);
  background: rgba(255, 250, 243, 0.9);
`;

const MetricValue = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
`;

const MetricLabel = styled.div`
  margin-top: 6px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({ theme }) => theme.text_secondary};
`;

const CampaignCard = styled.div`
  border-radius: 18px;
  padding: 26px;
  background: linear-gradient(135deg, #60342f 0%, #8a5a42 55%, #3d5a44 100%);
  color: #fff7eb;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  flex-wrap: wrap;
`;

const CampaignText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const CampaignTitle = styled.h2`
  margin: 0;
  font-size: 28px;
`;

const CampaignSub = styled.p`
  margin: 0;
  opacity: 0.9;
`;

const CampaignBtn = styled.button`
  border: none;
  cursor: pointer;
  border-radius: 999px;
  padding: 10px 20px;
  font-weight: 600;
  color: #4c2d22;
  background: #f6e7d0;
`;

const EmptyState = styled.div`
  width: 100%;
  border-radius: 16px;
  padding: 22px;
  text-align: center;
  border: 1px dashed ${({ theme }) => theme.text_secondary}40;
  color: ${({ theme }) => theme.text_secondary};
`;

const Title = styled.div`
  font-size: 34px;
  letter-spacing: -0.02em;
  font-weight: 700;
  display: flex;
  justify-content: ${({ center }) => (center ? "center" : "space-between")};
  align-items: center;
  color: ${({ theme }) => theme.text_primary};
  @media (max-width: 768px) {
    font-size: 28px;
  }
`;

const CardWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
  @media (max-width: 750px) {
    gap: 14px;
  }
`;

const Home = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    try {
      setLoading(true);
      const res = await getAllProducts();
      setProducts(res?.data || []);
    } catch (error) {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const tickerItems = [
    "NEW SEASON LOOKBOOK",
    "FREE SHIPPING ABOVE ₹1499",
    "SIGNATURE TAILORING",
    "LUXURY BASICS",
    "LIMITED CAPSULE DROP",
    "30 DAY EASY RETURNS",
  ];

  return (
    <Container>
      <Section>
        <HeroShowcase>
          <HeroPanel>
            <HeroImageSection>
              <HeroGlow />
            </HeroImageSection>
            <HeroContentSection>
              <HeroPanelContent>
                <HeroTitle>Discover everyday icons, built for every season.</HeroTitle>
                <HeroDesc>
                  Explore premium essentials, editorial silhouettes, and trend-led pieces curated for modern wardrobes.
                </HeroDesc>
                <MoodStrip>
                  <MoodChip tone="ivory">KERALA IVORY</MoodChip>
                  <MoodChip tone="leaf">LEAF GREEN</MoodChip>
                  <MoodChip tone="wine">WINE DRAPE</MoodChip>
                  <MoodChip tone="charcoal">CITY CHARCOAL</MoodChip>
                </MoodStrip>
                <HeroActions>
                  <HeroAction onClick={() => navigate("/shop")}>Explore Collection</HeroAction>
                  <HeroAction variant="ghost" onClick={() => navigate("/stylesync")}>
                    Try Virtual Styling
                  </HeroAction>
                </HeroActions>
              </HeroPanelContent>
              <FloatingCard>
                <span>New Capsule: Monochrome Tailoring</span>
                <StudioPill>STYLESYNC STUDIO</StudioPill>
              </FloatingCard>
            </HeroContentSection>
            <HeaderImageSection>
              <SaleTitle>SALE</SaleTitle>
              <SaleSubtitle>NEW COLLECTION</SaleSubtitle>
              <SaleButton onClick={() => navigate("/shop")}>Shop Now</SaleButton>
            </HeaderImageSection>
          </HeroPanel>
        </HeroShowcase>
      </Section>

      <TickerSection>
        <TickerTrack>
          {[...tickerItems, ...tickerItems].map((item, index) => (
            <TickerItem key={`${item}-${index}`}>{item}</TickerItem>
          ))}
        </TickerTrack>
      </TickerSection>

      <Section>
        <MetricGrid>
          <MetricCard>
            <MetricValue>120K+</MetricValue>
            <MetricLabel>Community Members</MetricLabel>
          </MetricCard>
          <MetricCard>
            <MetricValue>4.9/5</MetricValue>
            <MetricLabel>Average Product Rating</MetricLabel>
          </MetricCard>
          <MetricCard>
            <MetricValue>75+</MetricValue>
            <MetricLabel>Signature Collections</MetricLabel>
          </MetricCard>
          <MetricCard>
            <MetricValue>24h</MetricValue>
            <MetricLabel>Fast Dispatch Promise</MetricLabel>
          </MetricCard>
        </MetricGrid>
      </Section>

      <Section>
        <Title>Shop by Categories</Title>
        <CardWrapper>
          {category.map((item) => (
            <ProductCategoryCard key={item.name} category={item} />
          ))}
        </CardWrapper>
      </Section>

      <Section>
        <CampaignCard>
          <CampaignText>
            <CampaignTitle>Spring Layers Event</CampaignTitle>
            <CampaignSub>
              Build your look with lightweight jackets, textured knits, and utility staples up to 40% off.
            </CampaignSub>
          </CampaignText>
          <CampaignBtn onClick={() => navigate("/shop")}>Explore Campaign</CampaignBtn>
        </CampaignCard>
      </Section>

      <Section>
        <Title center>Our Bestseller</Title>
        {loading ? (
          <CardWrapper>
            <CircularProgress />
          </CardWrapper>
        ) : products.length > 0 ? (
          <CardWrapper>
            {products.slice(0, 12).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </CardWrapper>
        ) : (
          <EmptyState>
            No products found yet. Add products to your database to populate the bestseller section.
          </EmptyState>
        )}
      </Section>
    </Container>
  );
};

export default Home;
