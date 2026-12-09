import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../auth/AuthContext";
import type { Place } from "../weather/api/types";

const loadFirestore = async () => {
  const [firestore, { db }] = await Promise.all([
    import("firebase/firestore"),
    import("../../shared/lib/firebase"),
  ]);
  return { ...firestore, db };
};

/**
 * Favorites live in the `favorites` array of the user's profile document
 * (`users/{uid}`), which the Firestore rules already allow the owner to edit.
 */

/** Stable, Firestore-safe (no `undefined` fields) representation of a place. */
export const toFavorite = (place: Place): Place => {
  const favorite: Place = {
    // The detected location has no geocoder id; key it by rounded coordinates.
    id:
      place.id === "geo"
        ? `geo:${place.lat.toFixed(2)},${place.lon.toFixed(2)}`
        : place.id,
    name: place.name,
    lat: place.lat,
    lon: place.lon,
  };
  if (place.region) favorite.region = place.region;
  if (place.country) favorite.country = place.country;
  return favorite;
};

export const useFavorites = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const uid = user?.uid;
  const key = ["favorites", uid];

  const query = useQuery({
    queryKey: key,
    enabled: Boolean(uid),
    staleTime: Infinity,
    queryFn: async () => {
      const { db, doc, getDoc } = await loadFirestore();
      const snapshot = await getDoc(doc(db, "users", uid as string));
      return (snapshot.data()?.favorites ?? []) as Place[];
    },
  });

  const mutation = useMutation({
    mutationFn: async ({ place, add }: { place: Place; add: boolean }) => {
      const { db, doc, setDoc, arrayUnion, arrayRemove } =
        await loadFirestore();
      // merge: the profile doc may not exist yet (e.g. Google sign-in).
      await setDoc(
        doc(db, "users", uid as string),
        { favorites: add ? arrayUnion(place) : arrayRemove(place) },
        { merge: true }
      );
    },
    onMutate: async ({ place, add }) => {
      await queryClient.cancelQueries({ queryKey: key });
      const previous = queryClient.getQueryData<Place[]>(key) ?? [];
      queryClient.setQueryData<Place[]>(
        key,
        add ? [...previous, place] : previous.filter((f) => f.id !== place.id)
      );
      return { previous };
    },
    onError: (_error, _vars, context) => {
      queryClient.setQueryData(key, context?.previous ?? []);
    },
  });

  const favorites = query.data ?? [];

  return {
    isSignedIn: Boolean(uid),
    favorites,
    isFavorite: (place: Place) => {
      const id = toFavorite(place).id;
      return favorites.some((f) => f.id === id);
    },
    toggle: (place: Place) => {
      const favorite = toFavorite(place);
      const exists = favorites.find((f) => f.id === favorite.id);
      // arrayRemove needs the exact stored object, so remove the stored copy.
      mutation.mutate({ place: exists ?? favorite, add: !exists });
    },
    isError: mutation.isError,
  };
};
