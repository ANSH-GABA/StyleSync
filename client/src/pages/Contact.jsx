import React from "react";
import styled from "styled-components";
import { EmailRounded, LocationOnRounded, PhoneRounded, SupportAgentRounded } from "@mui/icons-material";
import CollageBg from "../utils/Images/collage-bg.jpg";
// const Container = styled.div`
//   padding: 18px 30px 180px;
//   height: calc(100vh - 64px);
//   overflow-y: auto;
//   background:
//     radial-gradient(circle at 10% 0%, #f6ecff 0%, transparent 40%),
//     radial-gradient(circle at 90% 0%, #e7f7f2 0%, transparent 42%),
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
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 16px;
  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const InfoCard = styled.div`
  border-radius: 20px;
  padding: 26px;
  background: linear-gradient(120deg, #111827 0%, #334155 50%, #1f2937 100%);
  color: #fff;
  box-shadow: 0 18px 34px rgba(0, 0, 0, 0.2);
`;

const Title = styled.h1`
  margin: 0;
  font-size: 40px;
  letter-spacing: -0.02em;
  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

const Sub = styled.p`
  margin-top: 8px;
  opacity: 0.9;
`;

const PointList = styled.div`
  margin-top: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Point = styled.div`
  display: flex;
  gap: 10px;
  align-items: flex-start;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 12px;
`;

const PointText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const PointTitle = styled.span`
  font-size: 13px;
  opacity: 0.9;
`;

const PointValue = styled.span`
  font-size: 16px;
  font-weight: 600;
`;

const FormCard = styled.div`
  border-radius: 20px;
  padding: 24px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.text_secondary}20;
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.06);
`;

const FormTitle = styled.h2`
  margin: 0;
  color: ${({ theme }) => theme.text_primary};
`;

const FormSub = styled.p`
  margin: 6px 0 0;
  color: ${({ theme }) => theme.text_secondary};
`;

const Form = styled.form`
  margin-top: 16px;
  display: grid;
  gap: 12px;
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Input = styled.input`
  width: 100%;
  border: 1px solid ${({ theme }) => theme.text_secondary}35;
  border-radius: 10px;
  padding: 12px;
  font-size: 14px;
  outline: none;
  &:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  min-height: 140px;
  border: 1px solid ${({ theme }) => theme.text_secondary}35;
  border-radius: 10px;
  padding: 12px;
  resize: vertical;
  font-size: 14px;
  outline: none;
  &:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }
`;

const Submit = styled.button`
  border: none;
  border-radius: 10px;
  padding: 12px;
  font-size: 14px;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(120deg, #0f766e 0%, #2563eb 100%);
  cursor: pointer;
`;

const Contact = () => {
  return (
    <Container>
      <Wrapper>
        <InfoCard>
          <Title>Contact Us</Title>
          <Sub>
            Have questions about sizing, orders, shipping, or custom styling? Our team is here to help.
          </Sub>

          <PointList>
            <Point>
              <PhoneRounded fontSize="small" />
              <PointText>
                <PointTitle>Phone</PointTitle>
                <PointValue>+91 98765 43210</PointValue>
              </PointText>
            </Point>
            <Point>
              <EmailRounded fontSize="small" />
              <PointText>
                <PointTitle>Email</PointTitle>
                <PointValue>support@stylesync.com</PointValue>
              </PointText>
            </Point>
            <Point>
              <LocationOnRounded fontSize="small" />
              <PointText>
                <PointTitle>Studio Address</PointTitle>
                <PointValue>Bengaluru, India</PointValue>
              </PointText>
            </Point>
            <Point>
              <SupportAgentRounded fontSize="small" />
              <PointText>
                <PointTitle>Support Hours</PointTitle>
                <PointValue>Mon-Sat, 10:00 AM - 7:00 PM</PointValue>
              </PointText>
            </Point>
          </PointList>
        </InfoCard>

        <FormCard>
          <FormTitle>Send us a message</FormTitle>
          <FormSub>We usually reply within 24 hours.</FormSub>

          <Form onSubmit={(e) => e.preventDefault()}>
            <Row>
              <Input placeholder="Full name" />
              <Input type="email" placeholder="Email address" />
            </Row>
            <Row>
              <Input placeholder="Phone number" />
              <Input placeholder="Order ID (optional)" />
            </Row>
            <Textarea placeholder="Tell us how we can help..." />
            <Submit type="submit">Send Message</Submit>
          </Form>
        </FormCard>
      </Wrapper>
    </Container>
  );
};

export default Contact;
