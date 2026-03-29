import React, { useEffect, useState } from "react";
import ProductCard from "../components/cards/ProductCard";
import styled from "styled-components";
import { filter } from "../utils/data";
import { CircularProgress, Slider } from "@mui/material";
import { getAllProducts } from "../api";
import CollageBg from "../utils/Images/collage-bg.jpg";

const Container = styled.div`
  padding: 20px 24px 28px;
  height: calc(100vh - 80px);
  overflow: hidden;
  display: flex;
  align-items: flex-start;
  gap: 18px;

  @media (max-width: 768px) {
    padding: 14px 12px;
    height: calc(100vh - 80px);
    flex-direction: column;
    overflow-y: auto;
  }
  background:
    linear-gradient(rgba(250, 247, 242, 0.9), rgba(247, 242, 234, 0.92)),
    url(${CollageBg});
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
`;

const DashboardPane = styled.div`
  display: flex;
  width: 100%;
  height: 100%;
  gap: 18px;

  @media (max-width: 768px) {
    flex-direction: column;
    height: auto;
  }
`;

const Filters = styled.div`
  width: 286px;
  height: 100%;
  overflow-y: auto;
  padding: 16px 14px;
  border: 1px solid rgba(111, 89, 61, 0.22);
  border-radius: 16px;
  background: rgba(255, 250, 243, 0.92);
  box-shadow: 0 12px 28px rgba(58, 42, 24, 0.1);
  @media (min-width: 768px) {
    flex-shrink: 0;
  }
  @media (max-width: 768px) {
    width: 100%;
    height: auto;
    overflow: visible;
  }
`;

const SidebarHeader = styled.div`
  padding: 8px 10px 12px;
  border-bottom: 1px solid rgba(111, 89, 61, 0.18);
  margin-bottom: 8px;
`;

const SidebarTitle = styled.h2`
  margin: 0;
  font-size: 16px;
  letter-spacing: 0.04em;
  color: #3a2919;
`;

const SidebarSub = styled.p`
  margin: 6px 0 0;
  font-size: 12px;
  color: #7b6650;
`;

const FilterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 12px 10px;
`;
const Title = styled.div`
  font-size: 22px;
  font-weight: 700;
  color: #2f2317;
  letter-spacing: -0.02em;
`;
const Menu = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const ProductsPanel = styled.div`
  flex: 1;
  height: 100%;
  min-width: 0;
  border-radius: 16px;
  border: 1px solid rgba(111, 89, 61, 0.18);
  background: rgba(255, 255, 255, 0.8);
  box-shadow: 0 12px 28px rgba(58, 42, 24, 0.08);
  display: flex;
  flex-direction: column;
  overflow: hidden;

  @media (max-width: 768px) {
    height: auto;
  }
`;

const PanelHeader = styled.div`
  padding: 14px 16px;
  border-bottom: 1px solid rgba(111, 89, 61, 0.16);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

const PanelTitle = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: #2f2317;
`;

const PanelMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

const MetaChip = styled.span`
  font-size: 12px;
  color: #5f4b35;
  background: rgba(229, 214, 192, 0.55);
  border: 1px solid rgba(111, 89, 61, 0.2);
  border-radius: 999px;
  padding: 4px 10px;
`;

const Products = styled.div`
  flex: 1;
  padding: 14px 8px 14px;
  overflow-y: auto;
  height: 100%;
  min-width: 0;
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

const Item = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const SelectableItem = styled.div`
  cursor: pointer;
  display: flex;
  border: 1px solid rgba(111, 89, 61, 0.45);
  color: #5f4b35;
  border-radius: 999px;
  padding: 4px 10px;
  font-size: 14px;
  font-weight: 500;
  width: fit-content;
  transition: all 0.2s ease;
  ${({ selected }) =>
    selected &&
    `
  border: 1px solid #2f2317;
  color: #2f2317;
  background: rgba(239, 225, 203, 0.92);
  `}
`;

const ShopListing = () => {
  const sizeFilterItems = filter.find((item) => item.value === "size")?.items || [];
  const categoryFilterItems =
    filter.find((item) => item.value === "category")?.items || [];

  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 6000]);
  const [selectedSizes, setSelectedSizes] = useState(sizeFilterItems);
  const [selectedCategories, setSelectedCategories] = useState(categoryFilterItems);

  const getFilteredProductsData = async () => {
    setLoading(true);
    const shouldFilterSizes =
      selectedSizes.length > 0 && selectedSizes.length < sizeFilterItems.length;
    const shouldFilterCategories =
      selectedCategories.length > 0 &&
      selectedCategories.length < categoryFilterItems.length;

    await getAllProducts(
      `minPrice=${priceRange[0]}&maxPrice=${priceRange[1]}${
        shouldFilterSizes ? `&sizes=${selectedSizes.join(",")}` : ""
      }${
        shouldFilterCategories
          ? `&categories=${selectedCategories.join(",")}`
          : ""
      }`
    )
      .then((res) => {
        setProducts(res.data);
      })
      .catch(() => {
        setProducts([]);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    getFilteredProductsData();
  }, [priceRange, selectedSizes, selectedCategories]);

  const activeCategoryCount =
    selectedCategories.length === categoryFilterItems.length
      ? 0
      : selectedCategories.length;
  const activeSizeCount =
    selectedSizes.length === sizeFilterItems.length ? 0 : selectedSizes.length;

  return (
    <Container>
      {loading ? (
        <CircularProgress />
      ) : (
        <DashboardPane>
          <Filters>
            <SidebarHeader>
              <SidebarTitle>Filter Dashboard</SidebarTitle>
              <SidebarSub>Refine your looks by category, price and size</SidebarSub>
            </SidebarHeader>
            <Menu>
              {filter.map((filters) => (
                <FilterSection key={filters.value}>
                  <Title>{filters.name}</Title>
                  {filters.value === "price" ? (
                    <>
                      <Slider
                        aria-label="Price"
                        defaultValue={priceRange}
                        min={0}
                        max={6000}
                        size="small"
                        valueLabelDisplay="auto"
                        marks={[
                          { value: 0, label: "₹0" },
                          { value: 6000, label: "₹6000" },
                        ]}
                        sx={{
                          color: "#6c5036",
                          '& .MuiSlider-thumb': {
                            backgroundColor: "#5a402a",
                          },
                          '& .MuiSlider-track': {
                            border: "none",
                          },
                        }}
                        onChange={(e, newValue) => setPriceRange(newValue)}
                      />
                    </>
                  ) : filters.value === "size" ? (
                    <Item>
                      {filters.items.map((item) => (
                        <SelectableItem
                          key={item}
                          selected={selectedSizes.includes(item)}
                          onClick={() =>
                            setSelectedSizes((prevSizes) =>
                              prevSizes.includes(item)
                                ? prevSizes.filter(
                                    (category) => category !== item
                                  )
                                : [...prevSizes, item]
                            )
                          }
                        >
                          {item}
                        </SelectableItem>
                      ))}
                    </Item>
                  ) : filters.value === "category" ? (
                    <Item>
                      {filters.items.map((item) => (
                        <SelectableItem
                          key={item}
                          selected={selectedCategories.includes(item)}
                          onClick={() =>
                            setSelectedCategories((prevCategories) =>
                              prevCategories.includes(item)
                                ? prevCategories.filter(
                                    (category) => category !== item
                                  )
                                : [...prevCategories, item]
                            )
                          }
                        >
                          {item}
                        </SelectableItem>
                      ))}
                    </Item>
                  ) : null}
                </FilterSection>
              ))}
            </Menu>
          </Filters>
          <ProductsPanel>
            <PanelHeader>
              <PanelTitle>Shop Dashboard</PanelTitle>
              <PanelMeta>
                <MetaChip>{products.length} items</MetaChip>
                <MetaChip>{activeCategoryCount} category filters</MetaChip>
                <MetaChip>{activeSizeCount} size filters</MetaChip>
              </PanelMeta>
            </PanelHeader>
            <Products>
              <CardWrapper>
                {products?.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </CardWrapper>
            </Products>
          </ProductsPanel>
        </DashboardPane>
      )}
    </Container>
  );
};

export default ShopListing;
