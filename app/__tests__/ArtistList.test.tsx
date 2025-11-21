import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import ArtistList from "./../../components/ArtistList";


jest.mock("expo-router");

const mockPush = jest.fn();
jest.mock("expo-router", () => ({
  useRouter: () => ({ push: mockPush }),
}));

const artists = [
  { id: 1, name: "Dua Lipa", image: "url1" },
  { id: 2, name: "Adele", image: "url2" },
];

describe("ArtistList", () => {
  it("renderiza los artistas", () => {
    const { getByTestId } = render(<ArtistList artists={artists} />);

    expect(getByTestId("artist-box-Dua Lipa")).toBeTruthy();
    expect(getByTestId("artist-box-Adele")).toBeTruthy();
  });

  it("navega a ArtistDetailView al presionar un artista", () => {
    const { getByTestId } = render(<ArtistList artists={artists} />);

    const duaLipaBox = getByTestId("artist-box-Dua Lipa");
    fireEvent.press(duaLipaBox);

    expect(mockPush).toHaveBeenCalledWith({
      pathname: "/ArtistDetailView",
      params: {
        id: 1,
        name: "Dua Lipa",
        image: "url1",
      },
    });
  });
});
