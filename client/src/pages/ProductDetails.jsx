import { CircularProgress, Rating } from "@mui/material";
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Button from "../components/Button";
import { FavoriteBorder, FavoriteRounded } from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import { openSnackbar } from "../redux/reducers/snackbarSlice";
import { useDispatch } from "react-redux";
import {
  addToCart,
  addToFavourite,
  deleteFromFavourite,
  getFavourite,
  getProductDetails,
} from "../api";

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 99%;
  overflow-y: scroll;
`;
const Wrapper = styled.div`
  flex: 1;
  max-width: 1400px;
  display: flex;
  width: 100%;
  padding: 12px;
  gap: 32px;
  @media (max-width: 750px) {
    flex-direction: column;
    justify-content: center;
  }
`;
const ImageWrapper = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
const Image = styled.img`
  height: 600px;
  border-radius: 12px;
  @media (max-width: 750px) {
    height: 400px;
  }
`;

const Details = styled.div`
  display: flex;
  gap: 18px;
  flex-direction: column;
  padding: 4px 10px;
  flex: 1;
`;

const Title = styled.div`
  font-size: 28px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;
const Desc = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_primary};
`;
const InfoGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.text_secondary + 25};
  background: ${({ theme }) => theme.card};
`;
const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;
const InfoLabel = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_secondary};
`;
const InfoValue = styled.span`
  font-size: 14px;
  color: ${({ theme }) => theme.text_primary};
`;
const TagWrap = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
`;
const Tag = styled.span`
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.text_secondary + 40};
  color: ${({ theme }) => theme.text_primary};
  background: ${({ theme }) => theme.text_secondary + 15};
`;
const Name = styled.div`
  font-size: 18px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_primary};
`;
const Price = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 22px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};
`;
const Span = styled.div`
  font-size: 16px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary + 60};
  text-decoration: line-through;
  text-decoration-color: ${({ theme }) => theme.text_secondary + 50};
`;
const Percent = styled.div`
  font-size: 16px;
  font-weight: 500;
  color: green;
`;

const Sizes = styled.div`
  font-size: 18px;
  font-weight: 500;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
const Items = styled.div`
  display: flex;
  gap: 12px;
`;
const Item = styled.div`
  border: 1px solid ${({ theme }) => theme.primary};
  font-size: 14px;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  ${({ selected, theme }) =>
    selected &&
    `
  background: ${theme.primary};
  color: white;
  `}
`;
const ButtonWrapper = styled.div`
  display: flex;
  gap: 12px;
  width: 100%;
  flex-wrap: wrap;
`;

const FALLBACK_PRODUCT_IMAGE =
  "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=900&q=80";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState();
  const [selected, setSelected] = useState();
  const [favorite, setFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [cartLoading, setCartLoading] = useState(false);
  const [imageSrc, setImageSrc] = useState(FALLBACK_PRODUCT_IMAGE);

  const handleVirtualTryOn = () => {
    navigate("/stylesync", {
      state: {
        autoCamera: true,
        sourceProduct: {
          id: product?._id,
          title: product?.title,
          name: product?.name,
          image: product?.img,
          category: product?.category,
        },
      },
    });
  };

  const getProduct = async () => {
    setLoading(true);
    await getProductDetails(id).then((res) => {
      setProduct(res.data);
      setImageSrc(res?.data?.img || FALLBACK_PRODUCT_IMAGE);
      setLoading(false);
    });
  };

  const addFavorite = async () => {
    const token = localStorage.getItem("krist-app-token");
    if (!token) {
      dispatch(
        openSnackbar({
          message: "Please sign in to add favourites",
          severity: "warning",
        })
      );
      return;
    }

    setFavoriteLoading(true);
    await addToFavourite(token, { productId: product?._id })
      .then((res) => {
        setFavorite(true);
        setFavoriteLoading(false);
      })
      .catch((err) => {
        setFavoriteLoading(false);
        dispatch(
          openSnackbar({
            message: err.message,
            severity: "error",
          })
        );
      });
  };
  const removeFavorite = async () => {
    const token = localStorage.getItem("krist-app-token");
    if (!token) {
      dispatch(
        openSnackbar({
          message: "Please sign in to update favourites",
          severity: "warning",
        })
      );
      return;
    }

    setFavoriteLoading(true);
    await deleteFromFavourite(token, { productId: product?._id })
      .then((res) => {
        setFavorite(false);
        setFavoriteLoading(false);
      })
      .catch((err) => {
        setFavoriteLoading(false);
        dispatch(
          openSnackbar({
            message: err.message,
            severity: "error",
          })
        );
      });
  };
  const addCart = async () => {
    setCartLoading(true);
    const token = localStorage.getItem("krist-app-token");
    if (!token) {
      setCartLoading(false);
      dispatch(
        openSnackbar({
          message: "Please sign in to add items to cart",
          severity: "warning",
        })
      );
      return;
    }

    await addToCart(token, { productId: product?._id, quantity: 1 })
      .then((res) => {
        setCartLoading(false);
        navigate("/cart");
      })
      .catch((err) => {
        setCartLoading(false);
        dispatch(
          openSnackbar({
            message: err.message,
            severity: "error",
          })
        );
      });
  };
  const checkFavourite = async () => {
    const token = localStorage.getItem("krist-app-token");
    if (!token) {
      setFavorite(false);
      setFavoriteLoading(false);
      return;
    }

    setFavoriteLoading(true);
    await getFavourite(token, { productId: product?._id })
      .then((res) => {
        const isFavorite = res.data?.some(
          (favorite) => favorite._id === product?._id
        );
        setFavorite(isFavorite);
        setFavoriteLoading(false);
      })
      .catch((err) => {
        setFavoriteLoading(false);
        dispatch(
          openSnackbar({
            message: err.message,
            severity: "error",
          })
        );
      });
  };

  useEffect(() => {
    getProduct();
    checkFavourite();
  }, []);

  return (
    <Container>
      {loading ? (
        <CircularProgress />
      ) : (
        <Wrapper>
          <ImageWrapper>
            <Image
              src={imageSrc}
              onError={() => setImageSrc(FALLBACK_PRODUCT_IMAGE)}
            />
          </ImageWrapper>
          <Details>
            <div>
              <Title>{product?.title}</Title>
              <Name>{product?.name}</Name>
            </div>
            <Rating value={3.5} />
            <Price>
              ₹{product?.price?.org}
              {product?.price?.off > 0 && (
                <>
                  <Span>₹{product?.price?.mrp}</Span>{" "}
                  <Percent>({product?.price?.off}% Off)</Percent>
                </>
              )}
            </Price>
            <Desc>{product?.desc}</Desc>
            <InfoGrid>
              <InfoRow>
                <InfoLabel>Dress Info:</InfoLabel>
                <InfoValue>{product?.desc || "No dress info available"}</InfoValue>
              </InfoRow>
              <InfoRow>
                <InfoLabel>Pricing:</InfoLabel>
                <InfoValue>
                  ₹{product?.price?.org}
                  {product?.price?.off > 0
                    ? ` (MRP ₹${product?.price?.mrp}, ${product?.price?.off}% off)`
                    : " (No active discount)"}
                </InfoValue>
              </InfoRow>
              <InfoRow>
                <InfoLabel>Tags:</InfoLabel>
                <TagWrap>
                  {(product?.category || []).map((cat) => (
                    <Tag key={cat}>{cat}</Tag>
                  ))}
                </TagWrap>
              </InfoRow>
            </InfoGrid>
            <Sizes>
              <Items>
                {product?.sizes.map((size) => (
                  <Item
                    selected={selected === size}
                    onClick={() => setSelected(size)}
                  >
                    {size}
                  </Item>
                ))}
              </Items>
            </Sizes>
            <ButtonWrapper>
              <Button
                text="Add to Cart"
                full
                outlined
                isLoading={cartLoading}
                onClick={() => addCart()}
              />
              <Button
                text="SS-VTO"
                full
                onClick={handleVirtualTryOn}
              />
              <Button text="Buy Now" full />
              <Button
                leftIcon={
                  favorite ? (
                    <FavoriteRounded sx={{ fontSize: "22px", color: "red" }} />
                  ) : (
                    <FavoriteBorder sx={{ fontSize: "22px" }} />
                  )
                }
                full
                outlined
                isLoading={favoriteLoading}
                onClick={() => (favorite ? removeFavorite() : addFavorite())}
              />
            </ButtonWrapper>
          </Details>
        </Wrapper>
      )}
    </Container>
  );
};

export default ProductDetails;
