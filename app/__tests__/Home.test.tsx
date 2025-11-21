import React from "react";
import { render, waitFor } from "@testing-library/react-native";
import Home from "./../home";
import * as api from "./../api-client";

jest.spyOn(api, "getMusicData").mockResolvedValue([
  { id: 1, name: "Snoop Dogg", image: "url1" },
]);

describe("Home", () => {
  it("carga y muestra la lista de artistas", async () => {
    const { getByTestId } = render(<Home />);

    await waitFor(() => {
      expect(getByTestId("artist-box-Snoop Dogg")).toBeTruthy();
    });
  });
});
