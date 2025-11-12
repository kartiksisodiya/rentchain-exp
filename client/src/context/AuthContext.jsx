useEffect(() => {
  const fetchUser = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:4000/api/v1/auth/me",
        {
          withCredentials: true,
        }
      );

      setUser(data.user);
      setIsAuthenticated(true);
    } catch (err) {
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  fetchUser();
}, []);
