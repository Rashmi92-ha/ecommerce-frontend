import { useEffect, useState } from "react";

// fetchFn must be a stable function (our service functions are); arg is a string or id
export const useFetch = (fetchFn, arg) => {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: null,
  });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false; // if the arguments change, ignore the older response

    setState((prev) => ({ ...prev, loading: true, error: null }));
    fetchFn(arg)
      .then((res) => {
        if (!ignore) setState({ data: res, loading: false, error: null });
      })
      .catch((err) => {
        if (!ignore) setState({ data: null, loading: false, error: err });
      });

    return () => {
      ignore = true;
    };
  }, [fetchFn, arg, reloadKey]);

  return { ...state, reload: () => setReloadKey((key) => key + 1) };
};
