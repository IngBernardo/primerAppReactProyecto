import React from "react";
import { render } from "@testing-library/react-native";
import ArtistBox from "./../../components/ArtistBox";

const mockArtist = {
  id: 1,
  name: "Bad Bunny",
  image: "https://test.com/badbunny.jpg",
};

describe("ArtistBox", () => {
  it("muestra el nombre del artista", () => {
    const { getByText } = render(<ArtistBox artist={mockArtist} />);
    expect(getByText("Bad Bunny")).toBeTruthy();
  });

  it("muestra la imagen del artista", () => {
    const { getByTestId } = render(<ArtistBox artist={mockArtist} />);
    const image = getByTestId("artist-image");
    expect(image).toBeTruthy();
  });
});
