import React from "react";
import styled from "styled-components";
import { LocalShippingRounded, ReceiptLongRounded, VerifiedRounded } from "@mui/icons-material";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CollageBg from "../utils/Images/collage-bg.jpg";

// const Container = styled.div`
//   padding: 18px 30px 180px;
//   height: calc(100vh - 64px);
//   overflow-y: auto;
//   background:
//     radial-gradient(circle at 10% 0%, #e7f3ff 0%, transparent 40%),
//     radial-gradient(circle at 90% 0%, #f7f0e8 0%, transparent 42%),
//     ${({ theme }) => theme.bg};
//   @media (max-width: 768px) {
//     padding: 14px 12px 140px;
//   }
// `;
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

  /* 👇 COLLAGE BACKGROUND */
  background: 
    linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0.9)),
    url(${CollageBg});

  background-size: cover;
  background-position: center;
  background-attachment: fixed;
`;

const Wrapper = styled.div`
  max-width: 1300px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Hero = styled.div`
  border-radius: 24px;
  padding: 30px;
  background: linear-gradient(120deg, #0f172a 0%, #1d4ed8 55%, #164e63 100%);
  color: #fff;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.18);
`;

const HeroTitle = styled.h1`
  margin: 0;
  font-size: 40px;
  letter-spacing: -0.03em;
  @media (max-width: 768px) {
    font-size: 30px;
  }
`;

const HeroSub = styled.p`
  margin: 8px 0 0;
  max-width: 700px;
  opacity: 0.9;
`;

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 18px;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.div`
  border-radius: 14px;
  padding: 14px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.28);
`;

const StatTop = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
`;

const StatValue = styled.div`
  margin-top: 7px;
  font-size: 26px;
  font-weight: 700;
`;

const OrdersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const OrderCard = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.text_secondary}26;
  border-radius: 16px;
  padding: 18px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
`;

const OrderId = styled.div`
  font-size: 12px;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.text_secondary};
`;

const Status = styled.span`
  border-radius: 999px;
  padding: 5px 10px;
  font-size: 11px;
  font-weight: 700;
  color: ${({ status }) => (status === "Delivered" ? "#14532d" : status === "Shipped" ? "#1e3a8a" : "#78350f")};
  background: ${({ status }) => (status === "Delivered" ? "#dcfce7" : status === "Shipped" ? "#dbeafe" : "#fef3c7")};
`;

const ProductName = styled.h3`
  margin: 10px 0 6px;
  font-size: 20px;
  color: ${({ theme }) => theme.text_primary};
`;

const Muted = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.text_secondary};
`;

const Footer = styled.div`
  margin-top: 12px;
  border-top: 1px solid ${({ theme }) => theme.text_secondary}1f;
  padding-top: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Price = styled.div`
  font-size: 22px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
`;

const TrackButton = styled.button`
  border: none;
  border-radius: 10px;
  padding: 8px 14px;
  font-weight: 600;
  color: #fff;
  background: linear-gradient(120deg, #0f766e, #2563eb);
  cursor: pointer;
`;

const EmptyMessage = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: ${({ theme }) => theme.text_secondary};
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: center;
  justify-content: center;
  min-height: 400px;

  h2 {
    margin: 0;
    font-size: 28px;
    color: ${({ theme }) => theme.text_primary};
  }

  p {
    margin: 0;
    max-width: 500px;
    line-height: 1.6;
  }
`;

const SignInLink = styled.button`
  border: none;
  background: linear-gradient(120deg, #0f766e, #2563eb);
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 15px;
  transition: opacity 0.3s ease;

  &:hover {
    opacity: 0.9;
  }
`;

const mockOrders = [
  {
    id: "ORD-10431",
    product: "Urban Utility Jacket",
    date: "Mar 19, 2026",
    status: "Shipped",
    amount: "₹99.00",
    shipping: "Expected by Mar 25",
  },
  {
    id: "ORD-10394",
    product: "Heritage Printed Kurta",
    date: "Mar 14, 2026",
    status: "Delivered",
    amount: "₹59.00",
    shipping: "Delivered on Mar 18",
  },
  {
    id: "ORD-10350",
    product: "Tailored City Blazer",
    date: "Mar 10, 2026",
    status: "Processing",
    amount: "₹119.00",
    shipping: "Preparing for dispatch",
  },
  {
    id: "ORD-10301",
    product: "Classic Linen Shirt",
    date: "Mar 02, 2026",
    status: "Delivered",
    amount: "₹49.00",
    shipping: "Delivered on Mar 06",
  },
];

const Orders = () => {
  const currentUser = useSelector((state) => state.user.currentUser);
  const navigate = useNavigate();

  if (!currentUser) {
    return (
      <Container>
        <Wrapper>
          <EmptyMessage>
            <h2>Sign in to view your orders</h2>
            <p>Access your order history, track shipments, and manage your purchases by signing in to your account.</p>
            <SignInLink onClick={() => navigate("/")}>Sign In / Create Account</SignInLink>
          </EmptyMessage>
        </Wrapper>
      </Container>
    );
  }

  return (
    <Container>
      <Wrapper>
        <Hero>
          <HeroTitle>Your Orders</HeroTitle>
          <HeroSub>
            Track your latest purchases, reorder your favorites, and stay updated with shipping status in real time.
          </HeroSub>
          <Stats>
            <StatCard>
              <StatTop>
                <ReceiptLongRounded fontSize="small" /> Total Orders
              </StatTop>
              <StatValue>24</StatValue>
            </StatCard>
            <StatCard>
              <StatTop>
                <LocalShippingRounded fontSize="small" /> In Transit
              </StatTop>
              <StatValue>2</StatValue>
            </StatCard>
            <StatCard>
              <StatTop>
                <VerifiedRounded fontSize="small" /> Delivered
              </StatTop>
              <StatValue>20</StatValue>
            </StatCard>
          </Stats>
        </Hero>

        <OrdersGrid>
          {mockOrders.map((order) => (
            <OrderCard key={order.id}>
              <Row>
                <OrderId>{order.id}</OrderId>
                <Status status={order.status}>{order.status}</Status>
              </Row>
              <ProductName>{order.product}</ProductName>
              <Muted>Order Date: {order.date}</Muted>
              <Muted>{order.shipping}</Muted>
              <Footer>
                <Price>{order.amount}</Price>
                <TrackButton>Track Order</TrackButton>
              </Footer>
            </OrderCard>
          ))}
        </OrdersGrid>
      </Wrapper>
    </Container>
  );
};

export default Orders;
