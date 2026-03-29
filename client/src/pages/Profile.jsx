import React, { useEffect, useMemo, useState } from "react";
import styled, { keyframes } from "styled-components";
import { Avatar, CircularProgress } from "@mui/material";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { getCart, getFavourite, getOrders } from "../api";
import {
  FavoriteBorder,
  PersonOutline,
  ReceiptLong,
  RefreshRounded,
  ShoppingCartOutlined,
} from "@mui/icons-material";

const drift = keyframes`
  0% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(2deg); }
  100% { transform: translateY(0px) rotate(0deg); }
`;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Container = styled.div`
  position: relative;
  min-height: calc(100vh - 80px);
  padding: 28px 22px;
  background: linear-gradient(135deg, #f8fbff 0%, #eef7f5 45%, #fff9ef 100%);
  color: ${({ theme }) => theme.text_primary};
  overflow-y: auto;
  overflow-x: hidden;
`;

const Glow = styled.div`
  position: absolute;
  border-radius: 999px;
  filter: blur(6px);
  opacity: 0.38;
  animation: ${drift} 8s ease-in-out infinite;
  z-index: 0;
`;

const GlowOne = styled(Glow)`
  width: 220px;
  height: 220px;
  top: 24px;
  right: -56px;
  background: radial-gradient(circle at center, #6bc0ff 0%, #a8ddff 70%);
`;

const GlowTwo = styled(Glow)`
  width: 180px;
  height: 180px;
  bottom: 18px;
  left: -58px;
  background: radial-gradient(circle at center, #ffc78a 0%, #ffe3bf 70%);
  animation-delay: 1.2s;
`;

const Content = styled.div`
  width: 100%;
  max-width: 980px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
  animation: ${fadeUp} 0.4s ease;
`;

const Card = styled.div`
  width: 100%;
  background: rgba(255, 255, 255, 0.84);
  border: 1px solid rgba(35, 54, 78, 0.1);
  backdrop-filter: blur(8px);
  border-radius: 18px;
  padding: 24px;
  box-shadow: 0 22px 36px rgba(22, 36, 56, 0.12);
`;

const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 22px;
`;

const UserBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const HeaderActions = styled.div`
  display: flex;
  gap: 10px;
`;

const ActionButton = styled.button`
  border: 1px solid rgba(26, 64, 119, 0.15);
  background: #fff;
  color: #1f4f82;
  border-radius: 10px;
  padding: 9px 12px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 10px 18px rgba(18, 54, 94, 0.16);
  }
`;

const Name = styled.h1`
  margin: 0;
  font-size: 30px;
  letter-spacing: 0.2px;
`;

const Email = styled.p`
  margin: 4px 0 0;
  color: ${({ theme }) => theme.text_secondary};
`;

const Role = styled.div`
  width: fit-content;
  margin-top: 8px;
  font-size: 13px;
  border: 1px solid rgba(7, 96, 165, 0.35);
  border-radius: 999px;
  padding: 4px 10px;
  color: #0b5b96;
  background: rgba(11, 91, 150, 0.08);
  text-transform: capitalize;
`;

const TabRow = styled.div`
  margin-top: 8px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

const TabButton = styled.button`
  border: 1px solid ${({ active }) => (active ? "#124f8a" : "rgba(20, 63, 112, 0.18)")};
  background: ${({ active }) => (active ? "#124f8a" : "#ffffff")};
  color: ${({ active }) => (active ? "#ffffff" : "#244d79")};
  border-radius: 999px;
  padding: 7px 14px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(160px, 1fr));
  gap: 14px;
  margin-top: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  border: 1px solid rgba(35, 54, 78, 0.14);
  border-radius: 12px;
  padding: 14px;
  background: #ffffff;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 22px rgba(17, 42, 77, 0.14);
  }
`;

const Label = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.text_secondary};
`;

const Value = styled.div`
  margin-top: 6px;
  font-size: 24px;
  font-weight: 700;
`;

const QuickActions = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(170px, 1fr));
  gap: 12px;
  margin-top: 16px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ActionLink = styled(NavLink)`
  text-decoration: none;
  color: #12314f;
  border: 1px solid rgba(21, 57, 94, 0.14);
  border-radius: 12px;
  background: #fff;
  padding: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(18, 79, 138, 0.46);
    box-shadow: 0 10px 20px rgba(20, 57, 97, 0.14);
  }
`;

const SectionCard = styled.div`
  margin-top: 16px;
  border: 1px solid rgba(35, 54, 78, 0.14);
  border-radius: 12px;
  padding: 14px;
  background: #ffffff;
`;

const MeterTrack = styled.div`
  width: 100%;
  height: 12px;
  border-radius: 999px;
  background: #e6edf5;
  overflow: hidden;
  margin-top: 8px;
`;

const MeterFill = styled.div`
  height: 100%;
  width: ${({ value }) => `${value}%`};
  border-radius: 999px;
  background: linear-gradient(90deg, #0e7490 0%, #2563eb 50%, #f59e0b 100%);
  transition: width 0.35s ease;
`;

const Hint = styled.p`
  margin: 8px 0 0;
  font-size: 13px;
  color: ${({ theme }) => theme.text_secondary};
`;

const InfoRow = styled.div`
  margin-top: 16px;
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 8px;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Key = styled.div`
  color: ${({ theme }) => theme.text_secondary};
  font-size: 14px;
`;

const Val = styled.div`
  font-size: 15px;
`;

const EmptyWrap = styled.div`
  width: 100%;
  min-height: calc(100vh - 80px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
`;

const SignInLink = styled(NavLink)`
  text-decoration: none;
  color: #fff;
  background: ${({ theme }) => theme.primary};
  border-radius: 8px;
  padding: 10px 16px;
  font-weight: 600;
`;

const LoadingWrap = styled.div`
  width: 100%;
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Profile = () => {
  const { currentUser } = useSelector((state) => state.user);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState({
    cartCount: 0,
    favoritesCount: 0,
    ordersCount: 0,
  });

  const loadStats = async () => {
    const token = localStorage.getItem("krist-app-token");
    if (!token || !currentUser) return;

    setLoading(true);
    try {
      const [cartRes, favRes, ordersRes] = await Promise.all([
        getCart(token),
        getFavourite(token),
        getOrders(token),
      ]);

      const cartItems = Array.isArray(cartRes?.data) ? cartRes.data : [];
      const favorites = Array.isArray(favRes?.data) ? favRes.data : [];
      const orders = Array.isArray(ordersRes?.data) ? ordersRes.data : [];

      setStats({
        cartCount: cartItems.length,
        favoritesCount: favorites.length,
        ordersCount: orders.length,
      });
    } catch (error) {
      setStats({
        cartCount: 0,
        favoritesCount: 0,
        ordersCount: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, [currentUser]);

  const engagementScore = useMemo(() => {
    return Math.min(
      100,
      stats.ordersCount * 20 + stats.favoritesCount * 12 + stats.cartCount * 8
    );
  }, [stats]);

  if (!currentUser) {
    return (
      <EmptyWrap>
        <h2>Please sign in to view your profile</h2>
        <SignInLink to="/">Go to Home</SignInLink>
      </EmptyWrap>
    );
  }

  if (loading) {
    return (
      <LoadingWrap>
        <CircularProgress />
      </LoadingWrap>
    );
  }

  return (
    <Container>
      <GlowOne />
      <GlowTwo />
      <Content>
        <Card>
          <Header>
            <UserBlock>
              <Avatar
                src={currentUser?.img}
                sx={{ width: 82, height: 82, fontSize: "32px" }}
              >
                {currentUser?.name?.[0]?.toUpperCase() || "U"}
              </Avatar>
              <div>
                <Name>{currentUser?.name || "User"}</Name>
                <Email>{currentUser?.email || "No email"}</Email>
                <Role>{currentUser?.role || "user"}</Role>
              </div>
            </UserBlock>
            <HeaderActions>
              <ActionButton onClick={loadStats}>
                <RefreshRounded sx={{ fontSize: "18px" }} />
                Refresh
              </ActionButton>
            </HeaderActions>
          </Header>

          <TabRow>
            <TabButton
              active={activeTab === "overview"}
              onClick={() => setActiveTab("overview")}
            >
              Overview
            </TabButton>
            <TabButton
              active={activeTab === "activity"}
              onClick={() => setActiveTab("activity")}
            >
              Activity
            </TabButton>
          </TabRow>

          {activeTab === "overview" ? (
            <>
              <Grid>
                <StatCard>
                  <Label>Cart Items</Label>
                  <Value>{stats.cartCount}</Value>
                </StatCard>
                <StatCard>
                  <Label>Favourites</Label>
                  <Value>{stats.favoritesCount}</Value>
                </StatCard>
                <StatCard>
                  <Label>Orders</Label>
                  <Value>{stats.ordersCount}</Value>
                </StatCard>
              </Grid>

              <QuickActions>
                <ActionLink to="/cart">
                  <ShoppingCartOutlined /> Go to Cart
                </ActionLink>
                <ActionLink to="/favorite">
                  <FavoriteBorder /> See Favourites
                </ActionLink>
                <ActionLink to="/orders">
                  <ReceiptLong /> View Orders
                </ActionLink>
              </QuickActions>
            </>
          ) : (
            <SectionCard>
              <Label>StyleSync Engagement</Label>
              <Value>{engagementScore}%</Value>
              <MeterTrack>
                <MeterFill value={engagementScore} />
              </MeterTrack>
              <Hint>
                Engagement grows with more items in cart, favourites, and completed orders.
              </Hint>
            </SectionCard>
          )}

          <SectionCard>
            <InfoRow>
              <Key>
                <PersonOutline sx={{ fontSize: "16px", marginBottom: "-3px" }} /> User ID
              </Key>
              <Val>{currentUser?._id || "Not available"}</Val>
            </InfoRow>
            <InfoRow>
              <Key>Account Type</Key>
              <Val>{currentUser?.role || "user"}</Val>
            </InfoRow>
          </SectionCard>
        </Card>
      </Content>
    </Container>
  );
};

export default Profile;
