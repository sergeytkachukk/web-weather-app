import { toFavorite } from "./useFavorites";

describe("toFavorite", () => {
  it("keeps geocoder places as they are", () => {
    expect(
      toFavorite({ id: "1", name: "Milan", lat: 1, lon: 2, country: "Italy" })
    ).toEqual({ id: "1", name: "Milan", lat: 1, lon: 2, country: "Italy" });
  });

  it("never produces undefined fields (Firestore rejects them)", () => {
    const favorite = toFavorite({
      id: "1",
      name: "Milan",
      lat: 1,
      lon: 2,
      region: undefined,
      country: undefined,
    });
    expect(Object.keys(favorite).sort()).toEqual(["id", "lat", "lon", "name"]);
  });

  it("keys the detected location by rounded coordinates", () => {
    expect(
      toFavorite({ id: "geo", name: "Here", lat: 45.46427, lon: 9.18951 }).id
    ).toBe("geo:45.46,9.19");
  });
});
