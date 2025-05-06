import { Breadcrumbs, Icon,styled,useTheme } from "@mui/material";
import KeyboardDoubleArrowRightRoundedIcon from '@mui/icons-material/KeyboardDoubleArrowRightRounded';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
// import { styled, useTheme } from "@mui/system";
import React from "react";
import { NavLink } from "react-router-dom";
const BreadcrumbRoot = styled("div")(() => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
}));

const BreadcrumbName = styled("h4")(() => ({
  margin: 0,
  fontSize: "16px",
  paddingBottom: "1px",
  verticalAlign: "middle",
  textTransform: "capitalize",
}));

const SubName = styled("span")(({ theme }) => ({
  textTransform: "capitalize",
  color: theme.palette.text.secondary,
  fontSize:16,
  fontWeight:"bold"
}));

const Separator = styled("h4")(({ theme }) => ({
  margin: 0,
  marginLeft: 8,
  paddingBottom: "3px",
  color: theme.palette.text.hint,
}));

const StyledIcon = styled(Icon)(() => ({
  marginLeft: 8,
  marginBottom: "4px",
  verticalAlign: "middle",
}));

const Breadcrumb = ({from, routeSegments }) => {
  const theme = useTheme();
  const hint = theme.palette.text.hint;

  return (
    <BreadcrumbRoot >
      {/* {routeSegments ? (
        <Hidden xsDown>
          <BreadcrumbName>{routeSegments[routeSegments.length - 1]["name"]}</BreadcrumbName>
          <Separator>|</Separator>
        </Hidden>
      ) : null} */}
      <Breadcrumbs
        separator={<KeyboardDoubleArrowRightRoundedIcon sx={{fontSize:16}}/>}
        sx={{
          display: "flex",
          alignItems: "center",
          position: "relative",
        }}
      >
        <NavLink to={"/"}>
        <HomeRoundedIcon sx={{fontSize:20,color:"#3661eb"}}/>
        </NavLink>
        {routeSegments
          ? routeSegments.map((route, index) => {
              return index !== routeSegments.length - 1 ? (
                <NavLink key={index} to={route?.path}>
                  <SubName>{route?.name}</SubName>
                </NavLink>
              ) : (
                <SubName key={index}>{route?.name}</SubName>
              );
            })
          : null}
      </Breadcrumbs>
    </BreadcrumbRoot>
  );
};

export default Breadcrumb;