import { Box, Card, CardContent, styled } from "@mui/material";
import { FC } from "react";
import { WeatherBottomInfo } from "./WeatherBottomInfo";
import { WeatherIcon } from "./WeatherIcon";
import { WhiteTypography } from "../../../shared/components/WhiteTypography";
import type { CurrentWeather } from "../api/types";

const WeatherCardWrapper = styled(Card)(({ theme }) => ({
  borderRadius: 15,
  padding: theme.spacing(2.5),
  width: "auto",
  height: "auto",
  backgroundColor: theme.palette.primary.dark,
}));

const CityStyling = styled(WhiteTypography)(({ theme }) => ({
  padding: theme.spacing(1),
  fontSize: theme.spacing(4),
}));

const MiddlePartStyling = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: theme.spacing(5, 3, 5, 3),
}));

const StyledBox = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  textAlign: "center",
  padding: theme.spacing(1),
}));

interface IProps {
  weather: CurrentWeather;
}

export const WeatherCard: FC<IProps> = ({ weather }) => (
  <WeatherCardWrapper>
    <CardContent>
      <StyledBox>
        <CityStyling component="h1">{weather.city}</CityStyling>

        <Box>
          <WhiteTypography variant="subtitle1">
            {weather.condition}
          </WhiteTypography>

          <WhiteTypography variant="subtitle1" textTransform="capitalize">
            {weather.description}
          </WhiteTypography>
        </Box>
      </StyledBox>

      <MiddlePartStyling>
        <WhiteTypography variant="h2">{weather.temperature}°C</WhiteTypography>

        <WeatherIcon condition={weather.condition} isNight={weather.isNight} />
      </MiddlePartStyling>

      <StyledBox>
        {weather.visibilityKm !== undefined && (
          <WeatherBottomInfo
            title="Visibility"
            value={`${weather.visibilityKm} km`}
          />
        )}

        <WeatherBottomInfo
          title="Windspeed"
          value={`${weather.windSpeed} m/s`}
        />

        <WeatherBottomInfo title="Humidity" value={`${weather.humidity}%`} />
      </StyledBox>
    </CardContent>
  </WeatherCardWrapper>
);
